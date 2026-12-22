'use strict';

/**
 * safety.js — Single chokepoint for path confinement and secret redaction.
 *
 * All tool results pass through here before they reach messages, transcripts,
 * or stream-json events. This guarantees secrets are never logged.
 *
 * Functions:
 *   validateCwd(cwd)           — realpath-resolve, reject system dirs
 *   confinePath(ctx, inputPath) — resolve + realpath containment check
 *   scrubSecrets(text)          — regex redaction of API keys, tokens, key blocks
 *   buildSafeEnv()              — filtered process.env for execSync
 *   isPathBlockedByDenyMatrix() — glob-like pattern matching for sensitive paths
 */

const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// D2: per-session realpath cache. Keyed on the ctx object itself so the cache
// is GC'd with the session. Permission checks stay synchronous; cache lookups
// are Map.get/set, not Promises — no TOCTOU regression because the deny
// matrix still runs on every call.
// ---------------------------------------------------------------------------

const _realpathCacheByCtx = new WeakMap();

function _getRealpathCache(ctx) {
  if (!ctx) return null;
  let m = _realpathCacheByCtx.get(ctx);
  if (!m) {
    m = new Map();
    _realpathCacheByCtx.set(ctx, m);
  }
  return m;
}

function cachedRealpathSync(ctx, p) {
  const cache = _getRealpathCache(ctx);
  if (!cache) return fs.realpathSync(p);
  const hit = cache.get(p);
  if (hit !== undefined) return hit;
  const real = fs.realpathSync(p);
  cache.set(p, real);
  return real;
}

function invalidateRealpathCache(ctx, paths) {
  if (!ctx) return;
  const cache = _realpathCacheByCtx.get(ctx);
  if (!cache) return;
  if (!paths || paths.length === 0) {
    cache.clear();
    return;
  }
  for (const p of paths) {
    cache.delete(p);
    if (!path.isAbsolute(p) && ctx.cwdRealpath) {
      cache.delete(path.resolve(ctx.cwdRealpath, p));
    }
  }
}

// ---------------------------------------------------------------------------
// System directories that the runner must never operate inside
// ---------------------------------------------------------------------------

const SYSTEM_DIRS = [
  '/',
  '/etc',
  '/usr',
  '/bin',
  '/sbin',
  '/var',
  '/tmp',
  '/System',
  '/Library',
  '/Applications',
  '/private',
  '/dev',
];

// Noise directories that traversal tools (list_files, search_text) skip and
// that the permission layer treats as blocked basenames. Lives here — a shared
// leaf both the tools and permissions import — so tool modules never depend on
// permissions.js (which would otherwise create a require cycle once the tool
// catalog derives categories from the tool modules).
const BLOCKED_DIRS = ['.git', 'node_modules', 'dist', 'build', 'coverage', 'actions-runner'];

// ---------------------------------------------------------------------------
// Deny matrix — path patterns that are always denied (read or write)
// ---------------------------------------------------------------------------

/**
 * A11: the single source of truth for "this *filename* is sensitive".
 *
 * Before this consolidation the same list existed three times — here inside
 * DENY_MATRIX_PATTERNS, in shell-policy.js, and in permissions.js (where it was
 * dead code, exported and unit-tested but never reached by `check`). Three
 * copies meant three chances to update only two of them.
 *
 * These are deliberately *basename* tests, not path tests: they answer "is the
 * last path segment a sensitive kind of file?" regardless of where it lives.
 * The directory-segment rules below are a separate tier — see the comment on
 * DENY_MATRIX_PATTERNS for why the two must not be merged.
 */
const BLOCKED_BASENAME_PATTERNS = [
  // Block env files conservatively: .env, .env.local, .env.test, .envrc, .env.example.
  /^\.env/i,
  /^\.netrc$/i,
  /^\.npmrc$/i,
  // Private-key and credential filenames
  /^id_rsa/i,
  /^id_ed25519/i,
  /\.pem$/i,
  /\.key$/i,
  /\.p8$/i,
  /\.p12$/i,
  /\.pfx$/i,
  /^credentials.*\.json$/i,
  /service[-_]?account.*\.json$/i,
  /firebase.*adminsdk.*\.json$/i,
  // Token / secret naming conventions
  /^token/i,
  /_token$/i,
  /secret/i,
];

/**
 * True when a bare filename (not a path) matches any sensitive-name pattern.
 * Callers that hold a full path should pass `path.basename(p)`.
 *
 * @param {string} basename
 * @returns {boolean}
 */
function isBlockedBasename(basename) {
  const name = String(basename || '');
  if (!name) return false;
  return BLOCKED_BASENAME_PATTERNS.some((pattern) => pattern.test(name));
}

/**
 * Check for one exact protected directory name anywhere in a path.
 *
 * The comparison is intentionally case-insensitive. Most Macs treat `.ssh`
 * and `.SSH` as the same on-disk directory, while Linux commonly treats them
 * as different names. Applying the same conservative rule before any file
 * access makes the safety boundary portable and also protects write targets
 * that do not exist yet (where `realpath` cannot repair the spelling).
 *
 * Splitting into path segments is important: it blocks the exact directory
 * `node_modules` without accidentally blocking an ordinary directory such as
 * `node_modules-old`.
 *
 * @param {string} candidatePath
 * @param {string} protectedSegment
 * @returns {boolean}
 */
function hasProtectedDirectorySegment(candidatePath, protectedSegment) {
  // Accept either slash style so the same predicate behaves predictably when
  // a transcript or test contains a Windows-style path on another platform.
  const segments = String(candidatePath || '')
    .replace(/\\/g, '/')
    .split('/');
  const protectedName = String(protectedSegment || '').toLowerCase();
  if (!protectedName) return false;
  return segments.some((segment) => segment.toLowerCase() === protectedName);
}

/**
 * Two tiers, intentionally kept apart:
 *
 *   1. Directory-segment rules — match anywhere in the *resolved path*, so a
 *      benignly-named file inside `.ssh/` is still denied.
 *   2. One basename rule, delegating to isBlockedBasename above.
 *
 * Collapsing tier 1 into tier 2 would change semantics: `/.git/` must match a
 * mid-path segment, whereas `.env` must match only the final segment (a
 * directory literally named `secrets` should not silently deny everything
 * beneath it via the basename tier).
 */
const DENY_MATRIX_PATTERNS = [
  // Tier 1: blocked directory segments (checked against the full resolved path)
  (p) => hasProtectedDirectorySegment(p, '.git'),
  (p) => hasProtectedDirectorySegment(p, '.ssh'),
  (p) => hasProtectedDirectorySegment(p, '.aws'),
  (p) => hasProtectedDirectorySegment(p, '.claude'),
  (p) => hasProtectedDirectorySegment(p, '.gnupg'),
  (p) => hasProtectedDirectorySegment(p, 'node_modules'),
  (p) => hasProtectedDirectorySegment(p, 'actions-runner'),
  (p) => hasProtectedDirectorySegment(p, '.bridge-runner'),
  // Tier 2: sensitive filenames, from the one shared list
  (p) => isBlockedBasename(path.basename(p)),
];

// Project context intentionally lives below .bridge-runner/ and .cursor/, so
// those two directories cannot use the ordinary tool deny matrix unchanged.
// Context files still inherit every credential-directory and sensitive-name
// denial that matters at the prompt boundary.
const PROJECT_ARTIFACT_BLOCKED_DIRS = Object.freeze([
  '.git',
  '.ssh',
  '.aws',
  '.claude',
  '.gnupg',
  'node_modules',
  'actions-runner',
]);

function isProjectArtifactPathBlocked(candidatePath) {
  if (isBlockedBasename(path.basename(candidatePath))) return true;
  return PROJECT_ARTIFACT_BLOCKED_DIRS.some((segment) => hasProtectedDirectorySegment(candidatePath, segment));
}

/**
 * Context identifiers become filenames later, so they must be one portable
 * path segment. Spaces and Unicode remain valid; separators, NUL, dot, and
 * dot-dot are the path-building forms that are unsafe.
 */
function isSafeProjectArtifactIdentifier(value) {
  if (typeof value !== 'string' || value.length === 0) return false;
  if (value === '.' || value === '..') return false;
  return !/[\\/\0]/.test(value);
}

function projectArtifactError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function relativePathEscapesRoot(relativePath) {
  return relativePath === '..' || relativePath.startsWith('..' + path.sep) || path.isAbsolute(relativePath);
}

/**
 * Read a project-derived context file without following repository-controlled
 * links. The root is explicit because some legitimate context layers live in
 * the project while others live in the user's configured instruction folder.
 *
 * @param {string} rootDir — authorized root for this artifact layer
 * @param {string} candidatePath — relative to rootDir, or an absolute path below it
 * @param {{ maxBytes: number, encoding?: BufferEncoding|null }} options
 * @returns {string|Buffer}
 */
function readProjectArtifact(rootDir, candidatePath, options = {}) {
  const maxBytes = options.maxBytes;
  const encoding = options.encoding === undefined ? 'utf8' : options.encoding;
  if (!rootDir || typeof rootDir !== 'string') {
    throw projectArtifactError('PROJECT_ARTIFACT_INVALID_ROOT', 'Project artifact root is required');
  }
  if (!candidatePath || typeof candidatePath !== 'string') {
    throw projectArtifactError('PROJECT_ARTIFACT_INVALID_PATH', 'Project artifact path is required');
  }
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 0) {
    throw projectArtifactError('PROJECT_ARTIFACT_INVALID_LIMIT', 'Project artifact byte limit is invalid');
  }

  const rootReal = fs.realpathSync(rootDir);
  if (!fs.statSync(rootReal).isDirectory()) {
    throw projectArtifactError('PROJECT_ARTIFACT_INVALID_ROOT', 'Project artifact root is not a directory');
  }

  const absolutePath = path.isAbsolute(candidatePath)
    ? path.resolve(candidatePath)
    : path.resolve(rootReal, candidatePath);
  const relativePath = path.relative(rootReal, absolutePath);
  if (relativePathEscapesRoot(relativePath)) {
    throw projectArtifactError('PROJECT_ARTIFACT_PATH_ESCAPE', 'Project artifact escapes its authorized root');
  }
  if (isProjectArtifactPathBlocked(absolutePath)) {
    throw projectArtifactError('PROJECT_ARTIFACT_PROTECTED', 'Project artifact path is protected');
  }

  // Reject links in every path component, not just the final filename. This
  // prevents a linked prompts/ or instructions/ directory from moving the
  // eventual read outside the selected root.
  let cursor = rootReal;
  let finalLstat = fs.lstatSync(rootReal);
  for (const segment of relativePath.split(path.sep).filter(Boolean)) {
    cursor = path.join(cursor, segment);
    finalLstat = fs.lstatSync(cursor);
    if (finalLstat.isSymbolicLink()) {
      throw projectArtifactError('PROJECT_ARTIFACT_SYMLINK', 'Project artifact symlinks are not allowed');
    }
  }

  const realPath = fs.realpathSync(absolutePath);
  const realRelative = path.relative(rootReal, realPath);
  if (relativePathEscapesRoot(realRelative)) {
    throw projectArtifactError('PROJECT_ARTIFACT_PATH_ESCAPE', 'Project artifact target escapes its authorized root');
  }
  if (isProjectArtifactPathBlocked(realPath)) {
    throw projectArtifactError('PROJECT_ARTIFACT_PROTECTED', 'Project artifact target is protected');
  }

  const noFollow = fs.constants.O_NOFOLLOW || 0;
  let fd;
  try {
    fd = fs.openSync(realPath, fs.constants.O_RDONLY | noFollow);
    const stat = fs.fstatSync(fd);
    if (!stat.isFile()) {
      throw projectArtifactError('PROJECT_ARTIFACT_NOT_FILE', 'Project artifact is not a regular file');
    }
    if (stat.dev !== finalLstat.dev || stat.ino !== finalLstat.ino) {
      throw projectArtifactError('PROJECT_ARTIFACT_CHANGED', 'Project artifact changed during validation');
    }
    if (stat.size > maxBytes) {
      throw projectArtifactError('PROJECT_ARTIFACT_TOO_LARGE', 'Project artifact exceeds its byte limit');
    }

    // Read at most one byte beyond the cap from the already validated file
    // descriptor. This keeps a concurrently growing file bounded as well.
    const chunks = [];
    let bytesRead = 0;
    while (bytesRead <= maxBytes) {
      const chunk = Buffer.alloc(Math.min(64 * 1024, maxBytes + 1 - bytesRead));
      const count = fs.readSync(fd, chunk, 0, chunk.length, null);
      if (count === 0) break;
      chunks.push(chunk.subarray(0, count));
      bytesRead += count;
    }
    if (bytesRead > maxBytes) {
      throw projectArtifactError('PROJECT_ARTIFACT_TOO_LARGE', 'Project artifact exceeds its byte limit');
    }
    const content = Buffer.concat(chunks, bytesRead);
    return encoding === null ? content : content.toString(encoding);
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

// ---------------------------------------------------------------------------
// Secret redaction patterns
// ---------------------------------------------------------------------------

// These are not "passwords", but they can still tie logs back to a person,
// device, account, organization, or long-lived session. We only redact them
// when nearby text says what the value is (for example "device_id=...").
// That keeps ordinary UUIDs useful for debugging local runs.
const STABLE_IDENTIFIER_VALUE =
  '(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|[A-Za-z0-9][A-Za-z0-9._-]{15,})';

const STABLE_IDENTIFIER_KEY = '[a-z0-9_.-]*(?:device|machine|organization|org|account|session)[_-]?(?:id|uuid)';
const STABLE_IDENTIFIER_KEY_PATTERN = new RegExp('^' + STABLE_IDENTIFIER_KEY + '$', 'i');

const STABLE_IDENTIFIER_PATTERNS = [
  {
    // Matches JSON, headers, and simple assignments:
    //   "deviceId": "abc..."
    //   organization_uuid=abc...
    //   x-session-id: abc...
    pattern: new RegExp(
      '((?:["\\\']?)' + STABLE_IDENTIFIER_KEY + '(?:["\\\']?)\\s*[:=]\\s*)(["\\\']?)' + STABLE_IDENTIFIER_VALUE + '\\2',
      'gi',
    ),
    replacement: (_match, prefix, quote) => prefix + quote + '[REDACTED:stable_identifier]' + quote,
  },
];

const SECRET_PATTERNS = [
  // Private key blocks (multi-line)
  {
    pattern:
      /-----BEGIN (?:RSA|OPENSSH|EC|DSA|PGP) PRIVATE KEY-----[\s\S]*?-----END (?:RSA|OPENSSH|EC|DSA|PGP) PRIVATE KEY-----/g,
    replacement: '[REDACTED:private_key_block]',
  },
  // Anthropic API keys
  { pattern: /sk-ant-[a-zA-Z0-9_-]{20,}/g, replacement: '[REDACTED:anthropic_key]' },
  // Generic sk-style API keys from third-party tools.
  { pattern: /sk-[a-zA-Z0-9]{20,}/g, replacement: '[REDACTED:generic_api_key]' },
  // GitHub personal access tokens
  { pattern: /ghp_[A-Za-z0-9]{36}/g, replacement: '[REDACTED:github_token]' },
  // GitHub classic tokens
  { pattern: /gho_[A-Za-z0-9]{36}/g, replacement: '[REDACTED:github_token]' },
  // AWS access keys
  { pattern: /AKIA[0-9A-Z]{16}/g, replacement: '[REDACTED:aws_access_key]' },
  // AWS secret keys (less specific but still worth catching)
  { pattern: /aws_secret_access_key\s*=\s*[^\s]+/gi, replacement: 'aws_secret_access_key=[REDACTED]' },
  // Bearer tokens in text
  { pattern: /Bearer\s+[A-Za-z0-9._-]{20,}/g, replacement: 'Bearer [REDACTED]' },
  // Generic OAuth-like tokens (ey... base64 JWT headers)
  { pattern: /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g, replacement: '[REDACTED:jwt]' },
  // Lines containing explicit secret assignment
  {
    pattern: /^(\s*.*(?:SECRET|TOKEN|PASSWORD|API.?KEY)\s*=\s*)(['"]?)([^\s'";,)}]+)(\2)/gim,
    replacement: (_match, prefix, quote, _value, closeQuote) => prefix + quote + '[REDACTED]' + closeQuote,
  },
];

// ---------------------------------------------------------------------------
// Environment variables to scrub from shell commands
// ---------------------------------------------------------------------------

const SCRUBBED_ENV_VARS = [
  'SSH_AUTH_SOCK',
  'SSH_AGENT_PID',
  'AWS_ACCESS_KEY_ID',
  'AWS_SECRET_ACCESS_KEY',
  'AWS_SESSION_TOKEN',
  'AWS_PROFILE',
  'AWS_REGION',
  'AWS_DEFAULT_REGION',
  'ANTHROPIC_API_KEY',
  'ANTHROPIC_BASE_URL',
  'CLAUDE_CODE_OAUTH_TOKEN',
  'CLAUDE_CONFIG_DIR',
  'GH_TOKEN',
  'GITHUB_TOKEN',
  'NPM_TOKEN',
  'OPENAI_API_KEY',
];

// ---------------------------------------------------------------------------
// validateCwd — called at run startup
// ---------------------------------------------------------------------------

/**
 * Validate and resolve the working directory.
 * Rejects system directories and non-existent paths.
 * Populates ctx.cwdRealpath with the resolved absolute path.
 *
 * @param {string} cwd — user-supplied working directory
 * @returns {{ valid: true, realpath: string } | { valid: false, reason: string }}
 */
function validateCwd(cwd) {
  const input = cwd || process.cwd();

  let real;
  try {
    real = fs.realpathSync(input);
  } catch {
    return { valid: false, reason: 'Working directory does not exist: ' + input };
  }

  // Block system directories
  for (const sysDir of SYSTEM_DIRS) {
    if (real === sysDir || real === sysDir + '/') {
      return { valid: false, reason: 'Refusing to run in system directory: ' + real };
    }
  }

  // Block home directory (exact match only — not subdirectories)
  const home = process.env.HOME || process.env.USERPROFILE;
  let realHome = null;
  try {
    realHome = home ? fs.realpathSync(home) : null;
  } catch {
    realHome = home || null;
  }
  if (realHome && real === realHome) {
    return {
      valid: false,
      reason: 'Refusing to run in home directory directly. Specify a subdirectory.',
    };
  }

  return { valid: true, realpath: real };
}

// ---------------------------------------------------------------------------
// confinePath — realpath-based containment check
// ---------------------------------------------------------------------------

/**
 * Resolve a requested relative path and verify it stays inside the working
 * directory using realpath to defeat symlink escapes.
 *
 * For non-existent paths (e.g. during write_file), the deepest existing
 * parent is realpath-checked.
 *
 * @param {object} ctx — { cwdRealpath }
 * @param {string} inputPath — relative path from the model
 * @returns {string|null} resolved absolute path, or null if containment fails
 */
function confinePath(ctx, inputPath) {
  if (path.isAbsolute(inputPath)) return null;

  const cwdInput = ctx.cwdRealpath || ctx.cwd || process.cwd();
  const cwdAbs = path.resolve(cwdInput);
  const resolved = path.resolve(cwdAbs, inputPath);

  // First do a plain path check. This catches simple "../" escapes and gives
  // tests with fake cwd values a safe fallback when the cwd does not exist.
  if (!resolved.startsWith(cwdAbs + path.sep) && resolved !== cwdAbs) {
    return null;
  }

  let realCwd;
  try {
    realCwd = cachedRealpathSync(ctx, cwdAbs);
  } catch {
    return resolved;
  }

  // Find the deepest existing component for realpath anchoring
  let anchor = resolved;
  while (anchor !== path.dirname(anchor) && !fs.existsSync(anchor)) {
    anchor = path.dirname(anchor);
  }

  try {
    const realAnchor = cachedRealpathSync(ctx, anchor);
    if (!realAnchor.startsWith(realCwd + path.sep) && realAnchor !== realCwd) {
      return null; // containment violation
    }
  } catch {
    return null;
  }

  return resolved;
}

// ---------------------------------------------------------------------------
// resolveFileTarget — unified path resolution for all file tools
// ---------------------------------------------------------------------------

/**
 * Resolve and validate a file path for tool operations, checking both the
 * lexical path (what the user typed) and the realpath target (where the file
 * actually lives). Returns both for downstream code to use.
 *
 * A symlink inside --cwd can have an innocent basename but point at a
 * deny-listed file or escape the tree; this function catches both.
 *
 * @param {object} ctx — runner context with cwd / cwdRealpath / cachedRealpath
 * @param {string} inputPath — user-provided path (relative or absolute)
 * @returns {object} { lexical, real, allowed, reason } or null on error
 */
function resolveFileTarget(ctx, inputPath) {
  if (!inputPath || typeof inputPath !== 'string') {
    return { lexical: null, real: null, allowed: false, reason: 'Invalid input path' };
  }

  const lexical = confinePath(ctx, inputPath);
  if (!lexical) {
    return { lexical: null, real: null, allowed: false, reason: 'Path escapes working directory' };
  }

  if (isPathBlockedByDenyMatrix(lexical)) {
    return { lexical, real: null, allowed: false, reason: 'Blocked by deny matrix (basename)' };
  }

  let real = null;
  try {
    const absolutePath = path.isAbsolute(inputPath) ? inputPath : path.join(ctx.cwd || '.', inputPath);
    if (fs.existsSync(absolutePath)) {
      real = cachedRealpathSync(ctx, absolutePath);
      if (isPathBlockedByDenyMatrix(real)) {
        return { lexical, real, allowed: false, reason: 'Blocked by deny matrix (realpath)' };
      }

      const cwdReal = cachedRealpathSync(ctx, ctx.cwdRealpath || ctx.cwd);
      if (!real.startsWith(cwdReal + path.sep) && real !== cwdReal) {
        return { lexical, real, allowed: false, reason: 'Realpath escapes working directory' };
      }
    }
  } catch {
    return { lexical, real: null, allowed: false, reason: 'Failed to resolve realpath' };
  }

  return { lexical, real, allowed: true, reason: null };
}

// ---------------------------------------------------------------------------
// scrubSecrets — regex-based redaction
// ---------------------------------------------------------------------------

/**
 * Replace stable telemetry-style identifiers when they are labeled in text.
 * This is intentionally narrower than "redact every UUID" because local run
 * ids, tool ids, and file names are useful breadcrumbs when debugging.
 *
 * @param {string} text
 * @returns {string}
 */
function scrubStableIdentifiers(text) {
  if (!text || typeof text !== 'string') return text;
  for (const { pattern, replacement } of STABLE_IDENTIFIER_PATTERNS) {
    text = text.replace(pattern, replacement);
  }
  return text;
}

function isStableIdentifierKey(key) {
  return STABLE_IDENTIFIER_KEY_PATTERN.test(String(key || ''));
}

/**
 * Replace secrets in a text string with redaction markers.
 * Used on all tool results before they enter messages or transcripts.
 *
 * @param {string} text
 * @returns {string}
 */
function scrubSecrets(text) {
  if (!text || typeof text !== 'string') return text;
  text = scrubStableIdentifiers(text);
  for (const { pattern, replacement } of SECRET_PATTERNS) {
    text = text.replace(pattern, replacement);
  }
  return text;
}

/**
 * A6: scrub, then cap. For error messages that must quote real file content
 * back to the model (apply_patch hunk mismatches), the quote is a second,
 * narrower disclosure channel than read_file. Scrubbing alone is pattern-based,
 * so a long line of ordinary-looking content would pass through whole; capping
 * bounds how much of any single line can escape that way.
 *
 * Order matters: scrub first, then truncate. Truncating first could slice a
 * secret in half so neither piece matches a redaction pattern.
 *
 * @param {string} text
 * @param {number} [maxChars=120]
 * @returns {string} scrubbed text, suffixed with " (truncated)" when capped
 */
function scrubAndTruncate(text, maxChars = 120) {
  const scrubbed = scrubSecrets(text);
  if (typeof scrubbed !== 'string' || scrubbed.length <= maxChars) return scrubbed;
  return scrubbed.slice(0, maxChars) + ' (truncated)';
}

/**
 * Walk through arrays and plain objects, scrubbing any string values found
 * inside. Think of this like checking every drawer in a filing cabinet: the
 * shape of the object stays the same, but sensitive text inside gets covered.
 *
 * @param {*} value
 * @param {(text: string) => string} scrubFn
 * @param {{preserveRootStableIdentifierKeys?: string[]}} options
 * @returns {*}
 */
function scrubObject(value, scrubFn = scrubSecrets, options = {}, parentKey = null, depth = 0) {
  if (typeof value === 'string') {
    const preserveRootKeys = options.preserveRootStableIdentifierKeys || [];
    const isPreservedRootKey = depth === 1 && preserveRootKeys.includes(parentKey);
    if (isStableIdentifierKey(parentKey) && !isPreservedRootKey) {
      return '[REDACTED:stable_identifier]';
    }
    return scrubFn(value);
  }
  if (Array.isArray(value)) return value.map((item) => scrubObject(item, scrubFn, options, parentKey, depth + 1));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = scrubObject(item, scrubFn, options, key, depth + 1);
    }
    return out;
  }
  return value;
}

// ---------------------------------------------------------------------------
// makeStreamingScrubber — line-aligned scrubber for chunked outputs (P1-11)
// ---------------------------------------------------------------------------

// Memory bounds. A single line with no newline is flushed in fixed-size slabs
// once it exceeds STREAM_MAX_LINE_HOLD; an unterminated private-key block is
// redacted fail-closed once it exceeds STREAM_MAX_PEM_HOLD.
const STREAM_MAX_LINE_HOLD = 64 * 1024;
const STREAM_MAX_PEM_HOLD = 256 * 1024;

// Fence markers for multi-line private-key blocks. Kept in sync with the
// private-key entry in SECRET_PATTERNS above.
const PEM_BEGIN_MARKER = /-----BEGIN (?:RSA|OPENSSH|EC|DSA|PGP) PRIVATE KEY-----/;
const PEM_END_MARKER = /-----END (?:RSA|OPENSSH|EC|DSA|PGP) PRIVATE KEY-----/;

/**
 * Create a streaming scrubber whose output is *split-invariant*: for a given
 * total input, the concatenated output of push()/end() is identical no matter
 * where the chunk boundaries fall (P1-11 acceptance criterion).
 *
 * How it works (replaces the old fixed 4KB trailing window, which could emit
 * half of a secret before the rest of it arrived):
 *
 *   1. Line alignment — complete lines are scrubbed and emitted as whole
 *      units; the trailing incomplete line is held until its newline (or
 *      end()) arrives. Every single-line pattern (API keys, JWTs, labeled
 *      stable identifiers, SECRET=... assignments) therefore sees the whole
 *      line at once, regardless of chunking.
 *   2. Bounded PEM parser — a `-----BEGIN ... PRIVATE KEY-----` fence with no
 *      END on the same line switches to a hold state that buffers the block
 *      (up to STREAM_MAX_PEM_HOLD) until the END fence closes it, then runs
 *      the buffered scrubber so the replacement marker matches non-streaming
 *      sinks exactly. Oversized blocks are redacted fail-closed: the marker
 *      is emitted and further block content is dropped until the END fence.
 *   3. Bounded memory — a pathological line longer than STREAM_MAX_LINE_HOLD
 *      is flushed in deterministic fixed-size slabs measured from the line
 *      start, so cut points depend on content, not chunk arrival.
 *
 * push() returns the scrubbed text safe to emit now; end() flushes the rest.
 */
function makeStreamingScrubber() {
  let partialLine = ''; // trailing bytes that have not seen a newline yet
  let inPem = false; // inside an unterminated private-key block
  let pemHold = ''; // buffered block content while inPem
  let pemOverflowed = false; // block exceeded cap: marker emitted, now dropping

  function scrubFull(text) {
    // Full scrubSecrets path (patterns + label-aware stable ids) so streaming
    // sinks match buffered sinks.
    return scrubSecrets(text);
  }

  // Consume one complete line (newline included) or a forced slab; return
  // whatever is safe to emit for it.
  function consume(piece) {
    if (inPem) {
      if (pemOverflowed) {
        // Marker already emitted; drop content until the END fence closes.
        const endMatch = piece.match(PEM_END_MARKER);
        if (endMatch) {
          inPem = false;
          pemOverflowed = false;
          return scrubFull(piece.slice(endMatch.index + endMatch[0].length));
        }
        return '';
      }
      pemHold += piece;
      if (PEM_END_MARKER.test(piece)) {
        // Whole block collected — buffered scrub replaces it with the same
        // [REDACTED:private_key_block] marker non-streaming sinks produce.
        const out = scrubFull(pemHold);
        inPem = false;
        pemHold = '';
        return out;
      }
      if (pemHold.length > STREAM_MAX_PEM_HOLD) {
        // Fail closed rather than grow without bound.
        pemHold = '';
        pemOverflowed = true;
        return '[REDACTED:private_key_block]';
      }
      return '';
    }

    const beginMatch = piece.match(PEM_BEGIN_MARKER);
    if (beginMatch && !PEM_END_MARKER.test(piece.slice(beginMatch.index))) {
      // Unterminated BEGIN fence: emit what precedes it, hold the rest.
      const before = piece.slice(0, beginMatch.index);
      inPem = true;
      pemHold = piece.slice(beginMatch.index);
      return before ? scrubFull(before) : '';
    }
    return scrubFull(piece);
  }

  return {
    push(chunk) {
      if (!chunk) return '';
      let out = '';
      partialLine += chunk;
      // Walk newlines with a cursor instead of re-slicing the buffer per
      // line, so one large push stays O(n).
      let start = 0;
      let nl;
      while ((nl = partialLine.indexOf('\n', start)) !== -1) {
        out += consume(partialLine.slice(start, nl + 1));
        start = nl + 1;
      }
      if (start > 0) partialLine = partialLine.slice(start);
      // Bound memory for a single enormous line: flush deterministic slabs
      // measured from the line start (chunk-arrival independent).
      while (partialLine.length > STREAM_MAX_LINE_HOLD) {
        const slab = partialLine.slice(0, STREAM_MAX_LINE_HOLD);
        partialLine = partialLine.slice(STREAM_MAX_LINE_HOLD);
        out += consume(slab);
      }
      return out;
    },
    end() {
      let out;
      if (inPem) {
        // Unterminated block at stream end: match buffered behavior, which
        // only redacts BEGIN..END pairs. Overflowed blocks stay dropped
        // (marker was already emitted) — fail closed.
        out = pemOverflowed ? '' : scrubFull(pemHold + partialLine);
      } else {
        out = scrubFull(partialLine);
      }
      partialLine = '';
      pemHold = '';
      inPem = false;
      pemOverflowed = false;
      return out;
    },
  };
}

// ---------------------------------------------------------------------------
// buildSafeEnv — filtered process.env for execSync
// ---------------------------------------------------------------------------

/**
 * Return a copy of process.env with sensitive variables removed.
 * Used by shell tools and agent workers to prevent credential leakage through
 * child processes.
 *
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [sourceEnv=process.env]
 * @returns {Record<string, string>}
 */
function buildSafeEnv(sourceEnv = process.env) {
  const env = {};
  for (const [k, v] of Object.entries(sourceEnv)) {
    if (SCRUBBED_ENV_VARS.includes(k)) continue;
    // Also scrub any var starting with these prefixes
    if (
      k.startsWith('AWS_') ||
      k.startsWith('ANTHROPIC_') ||
      k.startsWith('CLAUDE_') ||
      k.startsWith('OPENAI_') ||
      // OpenTelemetry uses the whole OTEL_* family for exporter settings.
      // Some values, especially OTLP header variables, can contain reusable
      // Authorization credentials and must never reach a shell or child agent.
      k.startsWith('OTEL_')
    ) {
      continue;
    }
    if (v !== undefined) env[k] = v;
  }
  return env;
}

// ---------------------------------------------------------------------------
// isPathBlockedByDenyMatrix — glob-like pattern check
// ---------------------------------------------------------------------------

/**
 * Check if a resolved absolute path matches any deny-matrix pattern.
 * Called from permissions.js alongside the category check.
 *
 * @param {string} resolvedPath — an absolute file path
 * @returns {boolean}
 */
function isPathBlockedByDenyMatrix(resolvedPath) {
  for (const matcher of DENY_MATRIX_PATTERNS) {
    if (matcher(resolvedPath)) return true;
  }
  return false;
}

/**
 * Shared predicate for traversal tools (search_text, and similar).
 *
 * Two independent boundaries, both required:
 *   1. Location — the candidate's realpath must stay under --cwd.
 *   2. File class — deny-matrix patterns (.env, keys, .ssh, …) stay blocked
 *      even when the file lives inside the authorized root.
 *
 * Symlink aliases are resolved before the checks so a link inside the project
 * cannot silently grant access to a file outside it.
 *
 * @param {object} ctx — runner context with cwd / cwdRealpath
 * @param {string} absolutePath — absolute path to the candidate file or dir
 * @returns {boolean}
 */
function isFileCandidateAllowed(ctx, absolutePath) {
  if (!absolutePath || typeof absolutePath !== 'string') return false;

  const cwdInput = ctx && (ctx.cwdRealpath || ctx.cwd);
  if (!cwdInput) return false;
  const cwdAbs = path.resolve(cwdInput);

  let rel = path.relative(cwdAbs, absolutePath);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return false;
  if (rel === '') rel = '.';

  const confined = confinePath(ctx, rel);
  if (!confined) return false;
  if (isPathBlockedByDenyMatrix(confined)) return false;

  // Re-check the realpath target so a project-local symlink cannot point at a
  // denied file or escape the working tree.
  try {
    if (!fs.existsSync(absolutePath)) return true;
    const real = cachedRealpathSync(ctx, absolutePath);
    let realCwd;
    try {
      realCwd = cachedRealpathSync(ctx, cwdAbs);
    } catch {
      realCwd = cwdAbs;
    }
    if (!real.startsWith(realCwd + path.sep) && real !== realCwd) return false;
    if (isPathBlockedByDenyMatrix(real)) return false;
  } catch {
    return false;
  }

  return true;
}

module.exports = {
  validateCwd,
  confinePath,
  resolveFileTarget,
  scrubSecrets,
  scrubAndTruncate,
  scrubStableIdentifiers,
  scrubObject,
  buildSafeEnv,
  isPathBlockedByDenyMatrix,
  isBlockedBasename,
  isProjectArtifactPathBlocked,
  isSafeProjectArtifactIdentifier,
  readProjectArtifact,
  isFileCandidateAllowed,
  cachedRealpathSync,
  invalidateRealpathCache,
  makeStreamingScrubber,
  STREAM_MAX_LINE_HOLD,
  STREAM_MAX_PEM_HOLD,
  SYSTEM_DIRS,
  BLOCKED_DIRS,
  BLOCKED_BASENAME_PATTERNS,
  PROJECT_ARTIFACT_BLOCKED_DIRS,
  DENY_MATRIX_PATTERNS,
  SCRUBBED_ENV_VARS,
};

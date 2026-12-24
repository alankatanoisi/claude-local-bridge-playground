'use strict';

/**
 * model-catalog.js — ONE versioned, provenance-backed model capability matrix (P1-07).
 *
 * Why this file exists:
 * Model/effort/thinking/pricing assumptions used to be scattered across
 * `model-capabilities.js` (regex rules), `model-pricing.js` (its own family
 * table), the runner CLI default, and the bridge default — and they disagreed.
 * This catalog is the single local source of truth that all of those consume.
 *
 * Honesty rules:
 * - The upstream Anthropic API remains the REAL source of truth. Unknown or
 *   future model IDs pass through unchanged; the catalog only validates what it
 *   positively knows and must never silently invent capabilities.
 * - Every entry records provenance (where the fact came from and when it was
 *   last checked). When a model's lifecycle status has its own source,
 *   `lifecycleProvenance` points to that source in `CATALOG_SOURCES`.
 *   Consumers surface `catalogVersion` so stale-catalog reports are possible.
 * - For Anthropic facts, official sources come first: docs.anthropic.com,
 *   code.claude.com/docs, support.claude.com. Entries whose facts were only
 *   confirmed by local experiment (not a live doc fetch) say so.
 */

// Bump the version whenever an entry changes; consumers report it in warnings.
const CATALOG_VERSION = '2026-12-23-opus-sonnet-5-6';

// Where each class of fact came from. `status` is deliberately blunt:
// 'verified-live' means someone actually fetched the official page on that
// date; 'local-experiment' means behavior was confirmed against the API via
// the bridge; 'unverified' means inherited knowledge awaiting a live check.
const CATALOG_SOURCES = Object.freeze([
  {
    id: 'anthropic-opus-5-6',
    url: 'https://platform.claude.com/docs/en/models/opus-5-6/overview',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Claude Opus 5.6 (released 2026-12-21, Active (latest), retirement not sooner than 2027-12-21): 1M ' +
      'context, 128K output, adaptive thinking always on (disabled and enabled both return 400), all five ' +
      'effort levels with default medium, $4/$20 with $0.20 cache reads and $8 one-hour cache writes. ' +
      'Requires 30-day data retention unless the organization is eligible for zero data retention; ' +
      'otherwise the Claude API returns 400.',
  },
  {
    id: 'anthropic-data-retention',
    url: 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      '"Covered Models" require 30-day data retention unless the organization qualifies for zero data ' +
      'retention: Fable 5.2, 5.1, and 5; Mythos 5.2, 5.1, and 5; and Opus 5.6. The runner cannot see an ' +
      "organization's retention setting, so it does not warn locally; an ineligible request gets a 400.",
  },
  {
    id: 'anthropic-sonnet-5-6',
    url: 'https://platform.claude.com/docs/en/models/sonnet-5-6/overview',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Claude Sonnet 5.6 (released 2026-12-21, Active (latest), retirement not sooner than 2027-12-21): 1M ' +
      'context, 128K output, adaptive thinking always on (disabled and between_tools both return 400 at ' +
      'every effort level), all five effort levels with default medium (Sonnet 5.5 defaults to high), ' +
      '$2/$10 with $0.10 cache reads and $4 one-hour cache writes. Non-default sampling returns 400.',
  },
  {
    id: 'anthropic-fable-5-2',
    url: 'https://platform.claude.com/docs/en/models/fable-5-2/overview',
    status: 'verified-live',
    checked: '2026-12-06',
    note: 'Fable/Mythos 5.2: 1M context, 128K output, always-on adaptive thinking, default effort high; $8/$40, $0.20 cache reads, $16 one-hour cache writes. Mythos access is limited.',
  },
  {
    id: 'anthropic-sonnet-5-5',
    url: 'https://platform.claude.com/docs/en/models/sonnet-5-5/overview',
    status: 'verified-live',
    checked: '2026-12-23',
    // 2026-12-23: the page now labels Sonnet 5.5 "Legacy", status "Active
    // (legacy)". Like Opus/Sonnet 4.6, it keeps lifecycle 'active' here.
    note: 'Sonnet 5.5 (Active (legacy) since Sonnet 5.6): 1M context, 128K synchronous output, default effort high; $2/$10, $0.10 cache reads (0.05x). Thinking cannot be fully disabled. between_tools turns off up-front thinking at high effort or below and is still not exposed by this runner.',
  },
  {
    id: 'anthropic-haiku-5-5',
    url: 'https://platform.claude.com/docs/en/models/haiku-5-5/overview',
    status: 'verified-live',
    checked: '2026-12-06',
    note: 'Haiku 5.5: 1M context, 128K output, API default effort medium. Prompts up to 100K cost $0.10/$0.50, above 100K $0.50/$2.50. Cache reads and writes count toward that prompt size. Thinking off is accepted at high effort or below.',
  },
  {
    id: 'anthropic-effort-2026-11',
    url: 'https://platform.claude.com/docs/en/build-with-claude/effort',
    status: 'verified-live',
    checked: '2026-12-23',
    note: 'Fable/Mythos 5.2, Opus 5.6, Sonnet 5.6, Sonnet 5.5, and Haiku 5.5 support all five effort levels. Opus 5.6, Opus 5.5, Sonnet 5.6, and Haiku 5.5 default to medium; the others default to high. Haiku accepts thinking disabled at high or below. Sonnet 5.5 rejects disabled; Sonnet 5.6 also rejects between_tools.',
  },
  {
    id: 'anthropic-models-overview',
    url: 'https://platform.claude.com/docs/en/about-claude/models/overview',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Current lineup is Fable 5.2, Opus 5.6, Sonnet 5.6, and Haiku 5.5. The docs recommend Opus 5.6 when unsure. ' +
      'Sonnet 4.5 is retired on Anthropic-operated platforms. Opus 4.5 is deprecated. Haiku 4.5 remains active.',
  },
  {
    id: 'anthropic-pricing',
    url: 'https://platform.claude.com/docs/en/about-claude/pricing',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Per-million token rates. Cache reads are 0.025x on Fable/Mythos 5.2 and 5.1, 0.05x on Opus 5.6, Opus 5.5, ' +
      'Sonnet 5.6, and Sonnet 5.5, and 0.1x elsewhere in this table. Haiku 5.5 uses a higher tier above 100K prompt tokens, ' +
      'counting cache reads and writes. This catalog stores the 1-hour cache-write rate. Claude 4.6 and later ' +
      '(except Haiku 5.5) and Mythos Preview include the full 1M context window at standard pricing.',
  },
  {
    id: 'anthropic-effort',
    url: 'https://platform.claude.com/docs/en/build-with-claude/effort',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Opus 5.6, Opus 5.5, Sonnet 5.6, and Haiku 5.5 default to medium. Other effort-capable models default to high. ' +
      'Mythos Preview, Opus 4.6, and Sonnet 4.6 accept max but not xhigh. Opus 4.5 is low/medium/high only. ' +
      'Haiku 4.5 rejects effort. Sonnet 4.5 is retired and no longer catalogued.',
  },
  {
    id: 'anthropic-thinking',
    url: 'https://platform.claude.com/docs/en/build-with-claude/thinking',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Fable/Mythos 5.2 and 5.1, Fable/Mythos 5, Opus 5.6, Opus 5.5, and Mythos Preview reject thinking disabled. ' +
      'Sonnet 5.6 rejects disabled and between_tools at every effort level. ' +
      'Sonnet 5.5 rejects disabled and accepts between_tools at high effort or below. Haiku 5.5 and Opus 5 ' +
      'accept disabled at high or below. Non-default sampling returns 400 on the current families. ' +
      'The output-limits table lists 128K max output for Mythos Preview (no Batches 300K beta).',
  },
  {
    id: 'anthropic-fable-5-1',
    url: 'https://platform.claude.com/docs/en/models/fable-5-1/overview',
    status: 'verified-live',
    checked: '2026-12-06',
    // 2026-12-06: the Mythos 5.1 page no longer mentions Project Glasswing;
    // it now names Anthropic's verification programs (status "Active
    // (verification required)"). The limited-availability label is unchanged.
    note:
      'Claude Fable 5.1 (released 2026-09-01): 1M context, 128K output, adaptive thinking always on, all five ' +
      'effort levels (default high), $10/$50 with $0.25 cache reads. Claude Mythos 5.1 shares the specs and ' +
      "pricing but is available only to organizations verified through Anthropic's verification programs, " +
      'such as the Cyber Verification Program.',
  },
  {
    id: 'anthropic-opus-5-5',
    url: 'https://platform.claude.com/docs/en/models/opus-5-5/overview',
    status: 'verified-live',
    checked: '2026-12-23',
    // 2026-12-23: the page now labels Opus 5.5 "Legacy", status "Active
    // (legacy)". Like Opus/Sonnet 4.6, it keeps lifecycle 'active' here.
    note:
      'Claude Opus 5.5 (released 2026-09-22; Active (legacy) since Opus 5.6): 1M context, 128K output, adaptive thinking always on ' +
      '(thinking disabled returns 400 at every effort level), all five effort levels with default medium, ' +
      '$4/$20 with $0.20 cache reads and $8 one-hour cache writes.',
  },
  {
    id: 'anthropic-legacy-4-6-pages',
    url: 'https://platform.claude.com/docs/en/models/opus-4-6/overview',
    status: 'verified-live',
    checked: '2026-12-06',
    note:
      'Opus 4.6 and Sonnet 4.6 model pages (the Sonnet page is /models/sonnet-4-6/overview): 1M context and ' +
      '128K max output on the synchronous Messages API. The 2026-07-26 catalog recorded 200K/64K for both; ' +
      'corrected here. Both are Active (legacy).',
  },
  {
    id: 'anthropic-opus-5',
    url: 'https://platform.claude.com/docs/en/about-claude/models/whats-new-opus-5',
    status: 'verified-live',
    checked: '2026-07-25',
    note: 'Opus 5 thinking defaults and the effort restriction when thinking is disabled.',
  },
  {
    id: 'anthropic-model-deprecations',
    url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    status: 'verified-live',
    checked: '2026-12-23',
    note:
      'Sonnet 4.5 retired on Anthropic platforms on 2026-11-30. Opus 4.1 retired 2026-08-05. ' +
      'Opus 4.5 deprecated 2026-11-23, tentative retirement 2027-01-22. Mythos Preview deprecated 2026-06-09. ' +
      'Opus 5.6 and Sonnet 5.6 are Active with retirement not sooner than 2027-12-21.',
  },
  {
    id: 'runner-thinking-experiment',
    url: 'repo:docs (model-aware thinking controls experiment, commit 42a69e1)',
    status: 'local-experiment',
    checked: '2026-07-16',
    note: 'Per-family adaptive/manual/disabled thinking behavior observed through the bridge.',
  },
]);

// Runner-visible effort vocabulary. 'auto' is a RUNNER-LOCAL reset sentinel:
// it means "omit output_config.effort entirely" and is never sent upstream.
const EFFORT_LEVELS = Object.freeze(['low', 'medium', 'high', 'xhigh', 'max']);
const EFFORT_AUTO = 'auto';
const STANDARD_EFFORT = Object.freeze(['low', 'medium', 'high', 'max']);
const XHIGH_EFFORT = EFFORT_LEVELS;

const THINKING_MODES = Object.freeze(['auto', 'adaptive', 'off']);

// Shared default model. The runner CLI and the bridge both read this constant
// so the two layers cannot drift apart again (P1-07 "defaults disagree").
const DEFAULT_MODEL = 'claude-sonnet-5';

// Shared per-family rate objects (single references, so identity comparisons
// across family members remain valid for consumers/tests). `cache_write` is
// the 1-hour cache-write rate (2x input), the convention every entry follows.
const FABLE_PRICING = Object.freeze({ input: 10.0, output: 50.0, cache_read: 1.0, cache_write: 20.0 });
// Fable/Mythos 5.1 keep Fable 5's per-token price but cache reads drop to
// 0.025x input ($0.25/MTok), so they need their own rate object.
const FABLE_5_1_PRICING = Object.freeze({ input: 10.0, output: 50.0, cache_read: 0.25, cache_write: 20.0 });
const FABLE_5_2_PRICING = Object.freeze({ input: 8.0, output: 40.0, cache_read: 0.2, cache_write: 16.0 });
// Sonnet 5.6 (2026-12-21) is priced exactly like Sonnet 5.5 and shares this object.
const SONNET_5_5_PRICING = Object.freeze({ input: 2.0, output: 10.0, cache_read: 0.1, cache_write: 4.0 });
const HAIKU_5_5_PRICING = Object.freeze({ input: 0.1, output: 0.5, cache_read: 0.01, cache_write: 0.2 });
const HAIKU_5_5_LONG_PRICING = Object.freeze({ input: 0.5, output: 2.5, cache_read: 0.05, cache_write: 1.0 });
const OPUS_PRICING = Object.freeze({ input: 5.0, output: 25.0, cache_read: 0.5, cache_write: 10.0 });
// Opus 5.5 is cheaper than Opus 5 and its cache reads are 0.05x input.
// Opus 5.6 (2026-12-21) is priced exactly like Opus 5.5, so it shares this
// object; give it its own object if the two prices ever diverge.
const OPUS_5_5_PRICING = Object.freeze({ input: 4.0, output: 20.0, cache_read: 0.2, cache_write: 8.0 });
// Sonnet 5 launched at an introductory $2/$10 through 2026-08-31; the pricing
// page (checked 2026-09-26) says that rate is now the standard price and the
// scheduled increase to $3/$15 will not occur.
const SONNET_5_PRICING = Object.freeze({ input: 2.0, output: 10.0, cache_read: 0.2, cache_write: 4.0 });
const SONNET_PRICING = Object.freeze({ input: 3.0, output: 15.0, cache_read: 0.3, cache_write: 6.0 });
const HAIKU_PRICING = Object.freeze({ input: 1.0, output: 5.0, cache_read: 0.1, cache_write: 2.0 });
const BASE_EFFORT = Object.freeze(['low', 'medium', 'high']);
const THINKING_OFF_EFFORT = BASE_EFFORT;

/**
 * Catalog entries. Date-suffixed IDs still match because every pattern accepts
 * either end-of-ID or another hyphen after the family name.
 *
 * thinking values:
 *   'always-on'         cannot be disabled; sending a thinking field is redundant
 *   'default-on'        on unless explicitly `{type:'disabled'}`; an entry may
 *                       further restrict which effort levels permit disabling
 *   'explicit-adaptive' needs `{type:'adaptive'}` to enable; omit to leave off
 *   'manual-only'       legacy budgeted thinking only; adaptive rejected
 *   'manual-or-none'    legacy models; adaptive rejected
 */
// ORDER MATTERS: `catalogEntryForModel` returns the first match, and a family
// pattern such as /^claude-fable-5(?:$|-)/ also matches "claude-fable-5-1".
// Point releases must therefore sit ABOVE their family entry.
const CATALOG_ENTRIES = Object.freeze([
  {
    // Released 2026-12-21. Without this entry the broad Opus 5 matcher below
    // claimed the id and priced it at $5/$25. Thinking is always on (disabled
    // returns 400 at every effort level) and the API default effort is medium.
    // Opus 5.6 is also a "Covered Model" (like Fable/Mythos 5.x): it requires
    // 30-day data retention unless the organization is eligible for zero data
    // retention. The runner cannot see that setting, so an ineligible account
    // gets a 400 from the API, not a local warning (see anthropic-data-retention).
    matches: /^claude-opus-5-6(?:$|-)/,
    label: 'Claude Opus 5.6',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: OPUS_5_5_PRICING,
    provenance: 'anthropic-opus-5-6',
  },
  {
    // Released 2026-12-21. Stricter than Sonnet 5.5: both `disabled` and
    // `between_tools` return 400 at every effort level, and the API default
    // effort is medium (Sonnet 5.5 defaults to high).
    matches: /^claude-sonnet-5-6(?:$|-)/,
    label: 'Claude Sonnet 5.6',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: SONNET_5_5_PRICING,
    provenance: 'anthropic-sonnet-5-6',
  },
  {
    matches: /^claude-fable-5-2(?:$|-)/,
    label: 'Claude Fable 5.2',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: FABLE_5_2_PRICING,
    provenance: 'anthropic-fable-5-2',
  },
  {
    matches: /^claude-mythos-5-2(?:$|-)/,
    label: 'Claude Mythos 5.2',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'limited-availability',
    pricing: FABLE_5_2_PRICING,
    provenance: 'anthropic-fable-5-2',
  },
  {
    matches: /^claude-sonnet-5-5(?:$|-)/,
    label: 'Claude Sonnet 5.5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: SONNET_5_5_PRICING,
    provenance: 'anthropic-sonnet-5-5',
  },
  {
    // The API default effort is medium. The runner omits effort unless asked,
    // so that default applies. Thinking can be disabled at high or below.
    matches: /^claude-haiku-5-5(?:$|-)/,
    label: 'Claude Haiku 5.5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'default-on',
    thinkingOffEffortLevels: THINKING_OFF_EFFORT,
    // The higher rate applies to the whole request once total prompt tokens exceed 100K.
    longContextThreshold: 100_000,
    longContextPricing: HAIKU_5_5_LONG_PRICING,
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: HAIKU_5_5_PRICING,
    provenance: 'anthropic-haiku-5-5',
  },

  {
    matches: /^claude-fable-5-1(?:$|-)/,
    label: 'Claude Fable 5.1',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: FABLE_5_1_PRICING,
    provenance: 'anthropic-fable-5-1',
  },
  {
    matches: /^claude-mythos-5-1(?:$|-)/,
    label: 'Claude Mythos 5.1',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'limited-availability',
    pricing: FABLE_5_1_PRICING,
    provenance: 'anthropic-fable-5-1',
  },
  {
    matches: /^claude-fable-5(?:$|-)/,
    label: 'Claude Fable 5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: FABLE_PRICING,
    provenance: 'anthropic-thinking',
  },
  {
    matches: /^claude-mythos-5(?:$|-)/,
    label: 'Claude Mythos 5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'limited-availability',
    pricing: FABLE_PRICING,
    provenance: 'anthropic-thinking',
  },
  {
    matches: /^claude-mythos-preview(?:$|-)/,
    label: 'Claude Mythos Preview',
    // Corrected 2026-12-06 from 200K / 64K. The pricing page says Mythos
    // Preview includes "the full 1M token context window at standard pricing",
    // and the thinking page's output-limits table lists it at 128K.
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: STANDARD_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    // Deprecated on 2026-06-09. Retirement is not announced, and access is
    // still limited. Anthropic no longer publishes a separate Preview price.
    // Use the successor Mythos family rate and label it as an estimate.
    lifecycle: 'deprecated',
    lifecycleProvenance: 'anthropic-model-deprecations',
    pricing: FABLE_PRICING,
    pricingSource: 'family-estimate',
    provenance: 'anthropic-thinking',
  },
  {
    // Thinking cannot be disabled on Opus 5.5 at any effort level, so it takes
    // the 'always-on' rule (omit the field; `--thinking off` is rejected).
    // Its API default effort is medium, shared with Haiku 5.5. The runner
    // omits effort unless asked, so that default applies as-is.
    matches: /^claude-opus-5-5(?:$|-)/,
    label: 'Claude Opus 5.5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'always-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: OPUS_5_5_PRICING,
    provenance: 'anthropic-opus-5-5',
  },
  {
    matches: /^claude-opus-5(?:$|-)/,
    label: 'Claude Opus 5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'default-on',
    thinkingOffEffortLevels: THINKING_OFF_EFFORT,
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: OPUS_PRICING,
    provenance: 'anthropic-opus-5',
  },
  {
    matches: /^claude-sonnet-5(?:$|-)/,
    label: 'Claude Sonnet 5',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'default-on',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: SONNET_5_PRICING,
    provenance: 'anthropic-thinking',
  },
  {
    matches: /^claude-opus-4-(?:8|7)(?:$|-)/,
    label: 'Claude Opus 4.7/4.8',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: XHIGH_EFFORT,
    thinking: 'explicit-adaptive',
    sampling: 'default-only',
    lifecycle: 'active',
    pricing: OPUS_PRICING,
    provenance: 'anthropic-thinking',
  },
  {
    matches: /^claude-opus-4-6(?:$|-)/,
    label: 'Claude Opus 4.6',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: STANDARD_EFFORT,
    thinking: 'explicit-adaptive',
    sampling: 'supported',
    lifecycle: 'active',
    pricing: OPUS_PRICING,
    provenance: 'anthropic-legacy-4-6-pages',
  },
  {
    matches: /^claude-sonnet-4-6(?:$|-)/,
    label: 'Claude Sonnet 4.6',
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    effortLevels: STANDARD_EFFORT,
    thinking: 'explicit-adaptive',
    sampling: 'supported',
    lifecycle: 'active',
    pricing: SONNET_PRICING,
    provenance: 'anthropic-legacy-4-6-pages',
  },
  {
    // Deprecated 2026-11-23. The deprecations page lists a tentative
    // retirement of 2027-01-22. Since 2026-12-21 the recommended replacement
    // is claude-opus-5-6, or claude-opus-5-5 for organizations that cannot
    // meet Opus 5.6's data-retention requirement.
    matches: /^claude-opus-4-5(?:$|-)/,
    label: 'Claude Opus 4.5',
    contextWindow: 200_000,
    maxOutputTokens: 64_000,
    effortLevels: BASE_EFFORT,
    thinking: 'manual-only',
    sampling: 'supported',
    lifecycle: 'deprecated',
    lifecycleProvenance: 'anthropic-model-deprecations',
    pricing: OPUS_PRICING,
    provenance: 'anthropic-effort',
  },
  {
    matches: /^claude-haiku-4-5(?:$|-)/,
    label: 'Claude Haiku 4.5',
    contextWindow: 200_000,
    maxOutputTokens: 64_000,
    effortLevels: null,
    thinking: 'manual-or-none',
    sampling: 'supported',
    lifecycle: 'active',
    pricing: HAIKU_PRICING,
    provenance: 'anthropic-models-overview',
  },
]);

// Family fallbacks for PRICING ONLY (capability validation never falls back —
// unknown models stay permissive-and-reported instead). Keys point at the
// newest known family member so estimates skew current, and callers are told
// the number is a family estimate rather than an exact published rate.
const PRICING_FAMILY_FALLBACKS = Object.freeze([
  { prefix: 'claude-opus', canonical: 'claude-opus-5-6' },
  { prefix: 'claude-fable', canonical: 'claude-fable-5-2' },
  { prefix: 'claude-mythos', canonical: 'claude-mythos-5-2' },
  { prefix: 'claude-sonnet', canonical: 'claude-sonnet-5-6' },
  { prefix: 'claude-haiku', canonical: 'claude-haiku-5-5' },
]);

const DEFAULT_PRICING = Object.freeze({ input: 3.0, output: 15.0, cache_read: 0.3, cache_write: 6.0 });

/** Find the catalog entry for a model ID, or null when the model is unknown. */
function catalogEntryForModel(model) {
  const modelId = String(model || '').toLowerCase();
  return CATALOG_ENTRIES.find((entry) => entry.matches.test(modelId)) || null;
}

/**
 * Pricing lookup with explicit provenance — never a silent fallback.
 * Returns { rates, source, label } where source is 'catalog',
 * 'family-estimate', or 'default-estimate'. Callers surface non-'catalog'
 * sources so cost numbers are labeled as estimates, not published rates.
 */
function pricingForModel(model, totalInputTokens) {
  const entry = catalogEntryForModel(model);
  if (entry) {
    // Without a prompt size, use the higher tier so budget projections stay conservative.
    const longPrompt =
      entry.longContextPricing && (totalInputTokens === undefined || totalInputTokens > entry.longContextThreshold);
    return {
      rates: longPrompt ? entry.longContextPricing : entry.pricing,
      source: entry.pricingSource || 'catalog',
      label: entry.label,
    };
  }
  const modelId = String(model || '').toLowerCase();
  for (const { prefix, canonical } of PRICING_FAMILY_FALLBACKS) {
    if (modelId.startsWith(prefix)) {
      const canonicalEntry = catalogEntryForModel(canonical);
      if (canonicalEntry) {
        return {
          rates: canonicalEntry.longContextPricing || canonicalEntry.pricing,
          source: 'family-estimate',
          label: canonicalEntry.label,
        };
      }
    }
  }
  return { rates: DEFAULT_PRICING, source: 'default-estimate', label: null };
}

module.exports = {
  CATALOG_VERSION,
  CATALOG_SOURCES,
  CATALOG_ENTRIES,
  DEFAULT_MODEL,
  DEFAULT_PRICING,
  EFFORT_LEVELS,
  EFFORT_AUTO,
  STANDARD_EFFORT,
  XHIGH_EFFORT,
  THINKING_MODES,
  catalogEntryForModel,
  pricingForModel,
};

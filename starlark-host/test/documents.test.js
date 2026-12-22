'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { loadDocuments } = require('../src/documents');

function captureError(fn) {
  try {
    fn();
  } catch (error) {
    return error;
  }
  assert.fail('expected unsafe document loading to fail');
}

function config(targetRoot, document, maxDocumentBytes = 1024) {
  return { targetRoot, documents: [document], maxDocumentBytes };
}

describe('Starlark document loading boundary', () => {
  it('loads an ordinary bounded document with stable metadata', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'starlark-doc-regular-'));
    try {
      fs.writeFileSync(path.join(root, 'ordinary.txt'), 'ordinary document\n');
      const [document] = loadDocuments(config(root, { id: 'ordinary', path: 'ordinary.txt' }));
      assert.equal(document.relativePath, 'ordinary.txt');
      assert.equal(document.text, 'ordinary document\n');
      assert.match(document.sha256, /^[0-9a-f]{64}$/);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it('rejects linked, protected, oversized, escaped, and invalid-id documents', () => {
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'starlark-doc-unsafe-'));
    const root = path.join(parent, 'root');
    const outside = path.join(parent, 'outside.txt');
    fs.mkdirSync(root);
    fs.writeFileSync(outside, 'OUTSIDE_SECRET_MARKER\n');
    fs.symlinkSync(outside, path.join(root, 'linked.txt'));
    fs.writeFileSync(path.join(root, '.env'), 'PASSWORD=hidden\n');
    fs.writeFileSync(path.join(root, 'large.txt'), 'large document');
    try {
      assert.match(
        captureError(() => loadDocuments(config(root, { id: 'linked', path: 'linked.txt' }))).message,
        /safe regular file/,
      );
      assert.match(
        captureError(() => loadDocuments(config(root, { id: 'protected', path: '.env' }))).message,
        /safe regular file/,
      );
      assert.match(
        captureError(() => loadDocuments(config(root, { id: 'large', path: 'large.txt' }, 2))).message,
        /exceeds 2 bytes/,
      );
      assert.match(
        captureError(() => loadDocuments(config(root, { id: 'escaped', path: '../outside.txt' }))).message,
        /escapes target root/,
      );
      assert.match(
        captureError(() => loadDocuments(config(root, { id: '../bad', path: 'large.txt' }))).message,
        /valid file identifier/,
      );
    } finally {
      fs.rmSync(parent, { recursive: true, force: true });
    }
  });
});

'use strict';

/**
 * P1-07 — one versioned, provenance-backed model capability matrix.
 *
 * Contract under test:
 *   - capabilities, pricing, and the shared default model all come from
 *     model-catalog.js (no independent tables that can drift)
 *   - `--effort auto` is a runner-local reset sentinel: accepted, never sent
 *   - unknown models stay permissive but produce an explicit warning that
 *     names the catalog version (reported, never silent)
 *   - pricing lookups report their provenance (catalog / family-estimate /
 *     default-estimate)
 */

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const catalog = require('../../src/runner/model-catalog');
const { resolveModelControls, capabilityForModel } = require('../../src/runner/model-capabilities');
const { resolveRatesDetailed, summarizeUsage } = require('../../src/runner/model-pricing');

describe('P1-07 model catalog', () => {
  it('uses point-release rules and prices for the November model additions', () => {
    for (const model of ['claude-fable-5-2', 'claude-mythos-5-2', 'claude-sonnet-5-5', 'claude-haiku-5-5']) {
      const entry = catalog.catalogEntryForModel(model);
      assert.equal(entry.maxOutputTokens, 128_000);
      assert.equal(entry.contextWindow, 1_000_000);
      assert.deepEqual(entry.effortLevels, ['low', 'medium', 'high', 'xhigh', 'max']);
    }
    assert.equal(catalog.catalogEntryForModel('claude-fable-5-2').pricing.input, 8);
    assert.equal(catalog.catalogEntryForModel('claude-sonnet-5-5').pricing.cache_read, 0.1);
    assert.throws(() => resolveModelControls({ model: 'claude-sonnet-5-5', thinking: 'off' }), /always on/);
    assert.deepEqual(
      resolveModelControls({ model: 'claude-haiku-5-5', thinking: 'off', effort: 'high' }).thinkingConfig,
      { type: 'disabled' },
    );
    assert.throws(
      () => resolveModelControls({ model: 'claude-haiku-5-5', thinking: 'off', effort: 'xhigh' }),
      /high effort/,
    );
  });

  // Opus 5.6 and Sonnet 5.6 were released 2026-12-21 (official model pages,
  // checked 2026-12-23). Before they had their own entries, the broad Opus 5
  // and Sonnet 5 matchers claimed both ids, which priced Opus 5.6 at $5/$25
  // and let `--thinking off` pass local validation only to fail upstream.
  it('uses point-release rules and prices for the December 5.6 additions', () => {
    const opus = catalog.catalogEntryForModel('claude-opus-5-6');
    const sonnet = catalog.catalogEntryForModel('claude-sonnet-5-6');
    assert.equal(opus.label, 'Claude Opus 5.6');
    assert.equal(sonnet.label, 'Claude Sonnet 5.6');
    for (const entry of [opus, sonnet]) {
      assert.equal(entry.contextWindow, 1_000_000);
      assert.equal(entry.maxOutputTokens, 128_000);
      assert.deepEqual(entry.effortLevels, ['low', 'medium', 'high', 'xhigh', 'max']);
      assert.equal(entry.thinking, 'always-on');
      assert.equal(entry.sampling, 'default-only');
      assert.equal(entry.lifecycle, 'active');
    }
    assert.deepEqual({ ...opus.pricing }, { input: 4, output: 20, cache_read: 0.2, cache_write: 8 });
    assert.deepEqual({ ...sonnet.pricing }, { input: 2, output: 10, cache_read: 0.1, cache_write: 4 });
    // Thinking cannot be turned off on either model at any effort level.
    for (const model of ['claude-opus-5-6', 'claude-sonnet-5-6']) {
      assert.throws(() => resolveModelControls({ model, thinking: 'off', effort: 'low' }), /always on/);
    }
    // The older family members keep their own rules.
    assert.equal(catalog.catalogEntryForModel('claude-opus-5').pricing.input, 5);
    assert.equal(catalog.catalogEntryForModel('claude-sonnet-5').pricing.cache_read, 0.2);
    // An id that no entry claims (a future major version) estimates its price
    // from the newest known family member. A dashed id such as claude-opus-5-7
    // would instead match the broad Opus 5 entry; FG-H2 documents that.
    const futureOpus = resolveRatesDetailed('claude-opus-6');
    assert.equal(futureOpus.source, 'family-estimate');
    assert.equal(futureOpus.label, 'Claude Opus 5.6');
    assert.equal(resolveRatesDetailed('claude-sonnet-6').label, 'Claude Sonnet 5.6');
  });

  it('has a version and provenance-annotated sources', () => {
    assert.equal(catalog.CATALOG_VERSION, '2026-12-23-opus-sonnet-5-6');
    assert.ok(catalog.CATALOG_SOURCES.length > 0);
    for (const source of catalog.CATALOG_SOURCES) {
      assert.ok(source.id && source.url && source.status, 'every source names id/url/status');
    }
    for (const entry of catalog.CATALOG_ENTRIES) {
      assert.ok(
        catalog.CATALOG_SOURCES.some((s) => s.id === entry.provenance),
        entry.label + ' cites a declared source',
      );
      assert.ok(entry.pricing, entry.label + ' carries pricing');
      assert.ok(Number.isInteger(entry.contextWindow), entry.label + ' carries a context window');
      assert.ok(Number.isInteger(entry.maxOutputTokens), entry.label + ' carries a maximum output limit');
    }
  });

  it('cites Anthropic’s deprecations record for both deprecated models', () => {
    for (const model of ['claude-mythos-preview', 'claude-opus-4-5']) {
      const entry = catalog.catalogEntryForModel(model);
      assert.equal(entry.lifecycle, 'deprecated', model);
      assert.equal(entry.lifecycleProvenance, 'anthropic-model-deprecations', model);
    }
  });

  it('runner and bridge share one default model', () => {
    const bridgeModels = require('../../src/models.js');
    assert.equal(bridgeModels.DEFAULT_MODEL, catalog.DEFAULT_MODEL);
    // package.json setting default must match too (docs/CLI drift guard).
    const pkg = require('../../package.json');
    assert.equal(
      pkg.contributes.configuration.properties['claudeLocalBridge.defaultModel'].default,
      catalog.DEFAULT_MODEL,
    );
  });

  it('--effort auto is a reset sentinel that omits the field entirely', () => {
    const controls = resolveModelControls({ model: 'claude-sonnet-4-6', effort: 'auto' });
    assert.equal(controls.effort, null, 'auto normalizes to null (omit output_config)');
    assert.equal(controls.warnings.length, 0);
    // 'auto' works even on models where explicit effort is unsupported —
    // because nothing gets sent.
    const legacy = resolveModelControls({ model: 'claude-haiku-4-5', effort: 'auto' });
    assert.equal(legacy.effort, null);
  });

  it('unknown models are permissive but REPORTED with the catalog version', () => {
    const controls = resolveModelControls({ model: 'claude-future-9', effort: 'xhigh', thinking: 'adaptive' });
    assert.equal(controls.capability.known, false);
    assert.equal(controls.warnings.length, 1);
    assert.match(controls.warnings[0], /not in the local capability catalog/);
    assert.ok(controls.warnings[0].includes(catalog.CATALOG_VERSION), 'warning names the catalog version');
    // Known models carry known: true and the same version tag.
    assert.equal(capabilityForModel('claude-sonnet-4-6').known, true);
    assert.equal(capabilityForModel('claude-sonnet-4-6').catalogVersion, catalog.CATALOG_VERSION);
  });

  it('invalid effort values list auto in the error message', () => {
    assert.throws(() => resolveModelControls({ model: 'claude-sonnet-4-6', effort: 'turbo' }), /auto, low, medium/);
  });

  it('pricing lookups report provenance instead of silently falling back', () => {
    assert.equal(resolveRatesDetailed('claude-sonnet-4-6').source, 'catalog');
    assert.equal(resolveRatesDetailed('claude-opus-4-9').source, 'family-estimate');
    assert.equal(resolveRatesDetailed('totally-unknown-model').source, 'default-estimate');
    assert.equal(resolveRatesDetailed('claude-sonnet-4-6').catalogVersion, catalog.CATALOG_VERSION);
    // The usage summary carries the source so downstream sinks can label it.
    const s = summarizeUsage('claude-opus-4-9', { input_tokens: 10 });
    assert.equal(s.pricingSource, 'family-estimate');
  });

  it('per-model validation still rejects unsupported combinations locally', () => {
    assert.throws(() => resolveModelControls({ model: 'claude-sonnet-4-6', effort: 'xhigh' }), /Supported levels/);
    assert.throws(() => resolveModelControls({ model: 'claude-haiku-4-5', thinking: 'adaptive' }), /not supported/);
    // Retired on Anthropic platforms. They stay unknown so a request is
    // reported and forwarded, instead of being offered as a known model.
    for (const retired of ['claude-sonnet-4-5', 'claude-opus-4-1']) {
      const retiredControls = resolveModelControls({ model: retired, effort: 'high' });
      assert.equal(retiredControls.capability.known, false, retired);
      assert.equal(retiredControls.warnings.length, 1, retired);
    }
    assert.throws(() => resolveModelControls({ model: 'claude-fable-5', thinking: 'off' }), /always on/);
    assert.throws(
      () => resolveModelControls({ model: 'claude-opus-5', effort: 'max', thinking: 'off' }),
      /high effort/,
    );
    assert.throws(() => resolveModelControls({ model: 'claude-opus-5', temperature: 0 }), /Omit --temperature/);
  });
});

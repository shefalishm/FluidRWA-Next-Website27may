import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const compiled = ts.transpileModule(fs.readFileSync('components/VendorComparisonTool.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX }
}).outputText;
const measurement = fs.readFileSync('public/assets/measurement.js', 'utf8');
const inline = fs.readFileSync('components/GoogleAnalytics.tsx', 'utf8').match(/\{`\s*(window\.dataLayer[\s\S]*?)`\}/)[1];

function setup({ httpOk = true, body = { ok: true, requestId: 'saved-comparison' }, reject = false, tracking = true, comparisonOk = true } = {}) {
  let stateIndex = 0;
  const listeners = {};
  const requests = [];
  const context = {
    exports: {}, URL, URLSearchParams, Set,
    Event: class { constructor(type) { this.type = type; } },
    location: { pathname: '/tools/vendor-comparison', origin: 'https://www.fluidrwa.com', href: 'https://www.fluidrwa.com/tools/vendor-comparison', search: '' },
    localStorage: { setItem() {} },
    sessionStorage: { getItem: () => null },
    document: { addEventListener() {} },
    addEventListener(name, fn) { listeners[name] = fn; },
    dispatchEvent(event) { listeners[event.type]?.(); },
    require(name) {
      if (name === '@/lib/vendorComparisonTool') return { vendorComparisonCategories: [] };
      if (name === 'react/jsx-runtime') return { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) };
      if (name === 'react') return {
        useEffect() {},
        useMemo: fn => fn(),
        useState: initial => [stateIndex++ === 9 ? true : initial, () => {}]
      };
      throw new Error(`Unexpected import: ${name}`);
    },
    async fetch(url) {
      requests.push(url);
      if (url === '/api/vendor-url-comparison') return { ok: comparisonOk, json: async () => ({ ok: comparisonOk }) };
      assert.equal(url, '/api/vendor-comparison-lead');
      if (reject) throw new Error('Mock network failure');
      return { ok: httpOk, json: async () => body };
    }
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(measurement, context);
  vm.runInContext(inline, context);
  if (!tracking) delete context.fluidRwaTrackEvent;
  vm.runInContext(compiled, context);
  const tree = context.exports.VendorComparisonTool();
  function findForm(node) {
    if (!node || typeof node !== 'object') return null;
    if (node.type === 'form' && node.props.className === 'vendor-access-form') return node;
    for (const child of [node.props?.children].flat(Infinity)) {
      const found = findForm(child);
      if (found) return found;
    }
    return null;
  }
  const form = findForm(tree);
  assert.ok(form, 'Render the real comparison lead form');
  return {
    context, requests,
    submit: () => form.props.onSubmit({ preventDefault() {} }),
    events: name => context.dataLayer.filter(args => args[0] === 'event' && args[1] === name)
  };
}

const saved = setup();
await saved.submit();
assert.equal(saved.events('vendor_intro_submit').length, 1);
assert.equal(saved.events('generate_lead').length, 1);
assert.equal(saved.events('generate_lead')[0][2].submission_id, 'saved-comparison');
assert.equal(saved.events('generate_lead')[0][2].request_source, 'vendor-comparison-tool');
await saved.submit();
assert.equal(saved.events('vendor_intro_submit').length, 1, 'Existing event API deduplicates repeated saved IDs');
assert.equal(saved.events('generate_lead').length, 1);

for (const options of [
  { httpOk: false },
  { body: { ok: false, requestId: 'not-saved' } },
  { reject: true },
  { body: { ok: true } },
  { body: { ok: true, requestId: null } },
  { body: { ok: true, mode: 'filtered', requestId: 'filtered' } }
]) {
  const failed = setup(options);
  await failed.submit();
  assert.equal(failed.events('vendor_intro_submit').length, 0);
  assert.equal(failed.events('generate_lead').length, 0);
  if (options.body?.ok && !options.body.requestId) {
    assert.ok(failed.requests.includes('/api/vendor-url-comparison'), 'Legacy success without an ID still unlocks');
  }
}
const noTracking = setup({ tracking: false });
await noTracking.submit();
assert.ok(noTracking.requests.includes('/api/vendor-url-comparison'), 'Tracking is optional');
const comparisonFailed = setup({ comparisonOk: false });
await comparisonFailed.submit();
assert.equal(comparisonFailed.events('generate_lead').length, 1, 'A later comparison failure does not undo the saved lead');
console.log('PASS: confirmed comparison save emits once by returned ID; failed, filtered and ID-less saves emit zero. All requests mocked.');

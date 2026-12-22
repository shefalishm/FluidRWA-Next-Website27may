import assert from 'node:assert/strict';
import * as crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = fs.readFileSync('app/api/conversion-analytics/route.ts', 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const day = new Date().toISOString().slice(0, 10);
const created_at = `${day}T12:00:00.000Z`;
const spam = Array.from({ length: 1001 }, (_, index) => ({
  id: `spam-${index}`, created_at, contact_email: 'repeat@real.testmail', request_source: 'submit-requirement', page_url: 'https://www.fluidrwa.com/submit-requirement'
}));
const buyer = { id: 'buyer-1', created_at, contact_email: 'buyer@real.testmail', request_source: 'submit-requirement', page_url: 'https://www.fluidrwa.com/submit-requirement' };
const vendor = { id: 'vendor-1', created_at, status: 'paid', contact_email: 'vendor@real.testmail', request_source: 'vendor-review-application', page_url: 'https://www.fluidrwa.com/vendor-membership' };
const vendorContact = { id: 'vendor-2', created_at, status: 'new', request_source: 'contact-vendor' };
const excluded = { id: 'qa-1', created_at, status: 'qa_test', request_source: 'contact-vendor' };
const investor = { id: 'investor-1', created_at, status: 'new', request_source: 'investor-interest' };
const priorInvestor = { ...investor, id: 'investor-prior', created_at: new Date(Date.now() - 8 * 86400000).toISOString() };
const qaInvestor = { ...investor, id: 'investor-qa', status: 'qa_test' };
const rows = [...spam, buyer, vendor, vendorContact, excluded, investor, priorInvestor, qaInvestor];
let detailQueries = 0;
const exports = {};
const analyticsVm = {
  exports, URL, URLSearchParams, Buffer, Date, Map, Set, console,
  process: { env: { ANALYTICS_DASHBOARD_KEY: 'test-secret', SUPABASE_URL: 'https://database.invalid', SUPABASE_SERVICE_ROLE_KEY: 'test-role' } },
  require(name) {
    if (name === '@/lib/formStore') return { formStoreConfig: () => ({ url: analyticsVm.process.env.SUPABASE_URL, key: analyticsVm.process.env.SUPABASE_SERVICE_ROLE_KEY }), formStoreFetch: (...args) => analyticsVm.fetch(...args) };
    if (name === 'node:crypto') return crypto;
    if (name === 'next/server') return { NextResponse: { json: (body, options) => ({ body, status: options?.status || 200 }) } };
    throw new Error(`Unexpected import ${name}`);
  },
  fetch: async (url) => {
    const query = new URL(url).searchParams;
    if (query.has('id')) {
      detailQueries++;
      assert.match(query.get('id'), /buyer-1/);
      assert.match(query.get('id'), /vendor-1/);
      assert.match(query.get('id'), /vendor-2/);
      assert.doesNotMatch(query.get('id'), /qa-1/);
      assert.match(query.get('id'), /investor-1/);
      assert.doesNotMatch(query.get('id'), /investor-(prior|qa)/);
      return { ok: true, json: async () => [{ ...buyer, status: 'qualified', vendor_category: 'Custody', vendor_name: 'Example provider', raw_payload: { FLUIDRWA_NOTIFICATION: { status: 'accepted' } } }, vendor, vendorContact, investor] };
    }
    const offset = Number(query.get('offset') || 0);
    return { ok: true, json: async () => rows.slice(offset, offset + 1000) };
  }
};
vm.runInNewContext(compiled, analyticsVm);

const result = await exports.GET({
  nextUrl: new URL('https://www.fluidrwa.com/api/conversion-analytics?days=7'),
  headers: new Headers({ Authorization: 'Bearer test-secret' })
});
assert.equal(result.status, 200);
assert.equal(result.body.summary.submissions, 1);
assert.equal(result.body.summary.qualifiedOrLater, 1);
assert.equal(result.body.summary.changePercent, 100, 'Previous investor interests do not become previous buyers');
assert.equal(result.body.investorInterests.submissions, 1);
assert.equal(result.body.investorInterests.previousSubmissions, 1);
assert.equal(result.body.leads.find(row => row.id === investor.id).type, 'Investor interest');
assert.equal(result.body.daily.reduce((sum, row) => sum + row.count, 0), 1);
assert.equal(result.body.sources.some(row => row.name === 'Investor Interest'), false);
assert.equal(result.body.recent.length, 1);
assert.equal(result.body.vendorApplications.submissions, 1);
assert.equal(result.body.vendorApplications.qualifiedOrLater, 1);
assert.equal(result.body.vendorApplications.paid, 1);
assert.equal(result.body.daily.reduce((sum, row) => sum + row.vendorApplications, 0), 1);
assert.equal(result.body.vendorEnquiries.submissions, 2);
assert.equal(result.body.vendorEnquiries.qualifiedOrLater, 1);
assert.equal(result.body.quarantinedRows, 1001);
assert.equal(detailQueries, 1);
assert.equal(result.body.recent[0].originPath, '/submit-requirement');
assert.equal(result.body.pipeline.qualified, 1);
assert.equal(result.body.pipeline.paid, 1);
assert.equal(result.body.pipeline.notificationAccepted, 1);
assert.equal(result.body.pipeline.notificationUnknown, 3);
assert.equal(JSON.stringify(result.body).includes('buyer@real.testmail'), false);
const unauthorized = await exports.PATCH({ headers: new Headers(), nextUrl: new URL('https://www.fluidrwa.com/api/conversion-analytics') });
assert.equal(unauthorized.status, 401);
const invalid = await exports.PATCH({ headers: new Headers({ Authorization: 'Bearer test-secret' }), nextUrl: new URL('https://www.fluidrwa.com/api/conversion-analytics'), text: async () => JSON.stringify({ id: 'invalid', status: 'paid' }) });
assert.equal(invalid.status, 400);
console.log('PASS: paginated lead counts, suspected-spam quarantine, separate investors and vendor applications. No network requests.');

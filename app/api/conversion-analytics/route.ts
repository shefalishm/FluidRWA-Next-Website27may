import { formStoreConfig, formStoreFetch } from "@/lib/formStore";
import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadRow = {
  id?: string;
  created_at?: string;
  contact_email?: string | null;
  status?: string;
  vendor_name?: string | null;
  vendor_category?: string | null;
  request_source?: string | null;
  page_url?: string | null;
  lead_source?: string | null;
  raw_payload?: Record<string, unknown> | null;
  company_name?: string | null;
};

const excludedBuyerSources = new Set([
  "investor-interest",
  "contact-general",
  "contact-vendor",
  "submit-project-listing",
  "vendor-membership",
  "vendor-waitlist",
  "quick-vendor-popup"
]);

function isBuyerSource(value: unknown) {
  const source = clean(value).toLowerCase();
  if (source && !/^[a-z0-9_-]{1,100}$/.test(source)) return false;
  if (excludedBuyerSources.has(source)) return false;
  if (source.includes("vendor-review") || source.includes("membership") || source.includes("apply-as-vendor")) return false;
  if (/(^|[-_ ])(qa|test|smoke)([-_ ]|$)/.test(source)) return false;
  return true;
}

function isVendorApplication(row: LeadRow) {
  const source = clean(row.request_source).toLowerCase();
  if (/(^|[-_ ])(qa|test|smoke)([-_ ]|$)/.test(source)) return false;
  return source === "vendor-review-application" || ["/vendor-membership", "/apply"].includes(pathFromUrl(clean(row.page_url)).replace(/\/$/, ""));
}

function isVendorEnquiry(row: LeadRow) {
  return isVendorApplication(row) || ["contact-vendor", "quick-vendor-popup", "vendor-waitlist", "apply-as-vendor", "vendor-membership"].includes(clean(row.request_source).toLowerCase());
}

function qualificationCount(rows: LeadRow[]) {
  return rows.filter((row) => ["qualified", "proposal_sent", "paid"].includes(clean(row.status))).length;
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function authorized(request: NextRequest) {
  const expected = process.env.ANALYTICS_DASHBOARD_KEY || "";
  const supplied = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!expected || !supplied) return false;
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  return expectedBuffer.length === suppliedBuffer.length && timingSafeEqual(expectedBuffer, suppliedBuffer);
}

function rawValue(row: LeadRow, key: string) {
  return clean(row.raw_payload?.[key]);
}

function pathFromUrl(value: string) {
  if (!value) return "";
  try {
    return new URL(value, "https://www.fluidrwa.com").pathname;
  } catch {
    return value.startsWith("/") ? value : "";
  }
}

function safeOriginPath(value: string) {
  return value.startsWith("/") && !value.startsWith("//") ? value : "";
}

function sourceLabel(source: string) {
  const labels: Record<string, string> = {
    "buyer-guide": "Category buyer guide",
    "company-profile": "Vendor profile",
    "contact-project": "Contact page",
    "organic-category-page": "Vendor category",
    "quick-project-popup": "Quick project enquiry",
    "quick-vendor-popup": "Quick vendor enquiry",
    "submit-requirement": "Direct project brief",
    "tokenization-checklist": "Tokenization checklist",
    "vendor-card": "Vendor card",
    "vendor-card-contact": "Vendor card contact",
    "vendor-comparison-tool": "Comparison tool",
    "vendor-contact-modal": "Vendor contact form"
  };
  return labels[source] || source.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Unattributed";
}

function classify(row: LeadRow) {
  const requestSource = clean(row.request_source) || "submit-requirement";
  const vendor = rawValue(row, "ATTRIBUTION_VENDOR_NAME") || clean(row.vendor_name);
  const category = rawValue(row, "ATTRIBUTION_VENDOR_CATEGORY") || clean(row.vendor_category) || "Unspecified";
  const originPath = safeOriginPath(rawValue(row, "ATTRIBUTION_ORIGIN_PATH")) || pathFromUrl(clean(row.page_url)) || "/submit-requirement";
  const originTitle = rawValue(row, "ATTRIBUTION_ORIGIN_TITLE");
  const isComparisonTool = requestSource === "vendor-comparison-tool";
  const profileVendor = vendor === "Vendor comparison shortlist" ? "" : vendor;
  return {
    createdAt: clean(row.created_at),
    status: clean(row.status) || "new",
    vendor: profileVendor,
    category,
    originPath,
    originTitle,
    source: requestSource,
    sourceLabel: sourceLabel(requestSource),
    vendorSpecific: Boolean(profileVendor) && !isComparisonTool
  };
}

function percentChange(current: number, previous: number) {
  if (!previous) return current ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

export async function GET(request: NextRequest) {
  if (!process.env.ANALYTICS_DASHBOARD_KEY) {
    return NextResponse.json({ ok: false, message: "Analytics access has not been configured." }, { status: 503 });
  }
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, message: "That analytics access key is not valid." }, { status: 401 });
  }

  const { url: supabaseUrl, key: serviceRoleKey } = formStoreConfig();
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ ok: false, message: "Supabase analytics is not configured." }, { status: 503 });
  }

  const days = Math.min(90, Math.max(7, Number(request.nextUrl.searchParams.get("days")) || 30));
  const now = new Date();
  const today = new Date(`${now.toISOString().slice(0, 10)}T00:00:00.000Z`);
  const currentStart = new Date(today.getTime() - (days - 1) * 86_400_000);
  const previousStart = new Date(currentStart.getTime() - days * 86_400_000);
  const allRows: LeadRow[] = [];
  const pageSize = 1000;
  for (let offset = 0; ; offset += pageSize) {
    const query = new URLSearchParams({
      select: "id,created_at,status,contact_email,request_source,page_url",
      created_at: `gte.${previousStart.toISOString()}`,
      order: "created_at.desc,id.desc",
      limit: String(pageSize),
      offset: String(offset)
    });
    const response = await formStoreFetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/vendor_intro_requests?${query}`, {
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`
      },
      cache: "no-store"
    });
    if (!response.ok) {
      console.error("conversion analytics query failed", await response.text());
      return NextResponse.json({ ok: false, message: "Conversion data could not be loaded." }, { status: 502 });
    }
    const page = (await response.json()) as LeadRow[];
    allRows.push(...page);
    if (page.length < pageSize) break;
  }

  const dailyEmailCounts = new Map<string, number>();
  for (const row of allRows) {
    const email = clean(row.contact_email).toLowerCase();
    const date = clean(row.created_at).slice(0, 10);
    if (!email || !date) continue;
    const key = `${date}:${email}`;
    dailyEmailCounts.set(key, (dailyEmailCounts.get(key) || 0) + 1);
  }
  const isQuarantined = (row: LeadRow) => {
    const source = clean(row.request_source);
    if (source && !/^[a-z0-9_-]{1,100}$/i.test(source)) return true;
    const email = clean(row.contact_email).toLowerCase();
    const date = clean(row.created_at).slice(0, 10);
    return Boolean(email && date && (dailyEmailCounts.get(`${date}:${email}`) || 0) > 10);
  };
  const quarantinedRows = allRows.filter(isQuarantined).length;
  const usableRows = allRows.filter((row) => !isQuarantined(row) && !["spam", "qa_test"].includes(clean(row.status)));
  const vendorApplications = usableRows.filter(isVendorApplication).filter((row) => clean(row.created_at));
  const currentVendorApplications = vendorApplications.filter((row) => new Date(clean(row.created_at)) >= currentStart);
  const previousVendorApplications = vendorApplications.filter((row) => new Date(clean(row.created_at)) < currentStart);
  const currentVendorEnquiries = usableRows.filter((row) => isVendorEnquiry(row) && new Date(clean(row.created_at)) >= currentStart);
  const investorInterests = usableRows.filter((row) => clean(row.request_source).toLowerCase() === "investor-interest" && clean(row.created_at));
  const currentInvestorInterests = investorInterests.filter((row) => new Date(clean(row.created_at)) >= currentStart);
  const previousInvestorInterests = investorInterests.filter((row) => new Date(clean(row.created_at)) < currentStart);
  const buyerMetadata = usableRows
    .filter((row) => !isVendorEnquiry(row))
    .filter((row) => isBuyerSource(row.request_source))
    .filter((row) => clean(row.created_at));
  const previousBuyerCount = buyerMetadata.filter((row) => new Date(clean(row.created_at)) < currentStart).length;
  const currentBuyerMetadata = buyerMetadata.filter((row) => new Date(clean(row.created_at)) >= currentStart);
  const currentBuyerIds = currentBuyerMetadata.map((row) => clean(row.id)).filter(Boolean);
  const currentIds = usableRows.filter(row => new Date(clean(row.created_at)) >= currentStart && !/(^|[-_ ])(qa|test|smoke)([-_ ]|$)/i.test(clean(row.request_source))).map(row => clean(row.id)).filter(Boolean);
  const currentDetails: LeadRow[] = [];
  for (let index = 0; index < currentIds.length; index += 90) {
    const ids = currentIds.slice(index, index + 90);
    const query = new URLSearchParams({
      select: "id,created_at,status,company_name,vendor_name,vendor_category,request_source,page_url,lead_source,raw_payload",
      id: `in.(${ids.join(",")})`
    });
    const response = await formStoreFetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/vendor_intro_requests?${query}`, {
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`
      },
      cache: "no-store"
    });
    if (!response.ok) {
      console.error("conversion analytics detail query failed", await response.text());
      return NextResponse.json({ ok: false, message: "Conversion data could not be loaded." }, { status: 502 });
    }
    currentDetails.push(...((await response.json()) as LeadRow[]));
  }
  const current = currentDetails.filter(row => currentBuyerIds.includes(clean(row.id))).map(classify).filter((row) => row.createdAt).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const pipelineRows = currentDetails.filter(row => !["spam", "qa_test"].includes(clean(row.status)));
  const pipeline = {
    new: pipelineRows.filter(row => !row.status || row.status === "new").length,
    qualified: pipelineRows.filter(row => row.status === "qualified").length,
    proposal_sent: pipelineRows.filter(row => row.status === "proposal_sent").length,
    paid: pipelineRows.filter(row => row.status === "paid").length,
    lost: pipelineRows.filter(row => row.status === "lost").length,
    notificationAccepted: pipelineRows.filter(row => (row.raw_payload?.FLUIDRWA_NOTIFICATION as { status?: string })?.status === "accepted").length,
    notificationDelivered: pipelineRows.filter(row => ["delivered", "opened", "clicked"].includes((row.raw_payload?.FLUIDRWA_NOTIFICATION as { lastEvent?: string })?.lastEvent || "")).length,
    notificationAttention: pipelineRows.filter(row => {
      const receipt = row.raw_payload?.FLUIDRWA_NOTIFICATION as { status?: string; lastEvent?: string } | undefined;
      return ["failed", "not_configured"].includes(receipt?.status || "") || ["bounced", "failed", "complained"].includes(receipt?.lastEvent || "");
    }).length,
    notificationUnknown: pipelineRows.filter(row => !row.raw_payload?.FLUIDRWA_NOTIFICATION).length
  };

  const group = <T extends { name: string }>(items: T[]) =>
    [...new Map(items.map((item) => [item.name, item])).values()];

  const profiles = group(
    current
      .filter((row) => row.vendorSpecific)
      .map((row) => ({ name: row.vendor, category: row.category, count: 0, lastSubmittedAt: row.createdAt }))
  ).map((profile) => ({
    ...profile,
    count: current.filter((row) => row.vendor === profile.name).length,
    lastSubmittedAt: current.find((row) => row.vendor === profile.name)?.createdAt || profile.lastSubmittedAt
  })).sort((a, b) => b.count - a.count || b.lastSubmittedAt.localeCompare(a.lastSubmittedAt));

  const categoryNames = [...new Set(current.map((row) => row.category))];
  const categories = categoryNames.map((name) => {
    const matches = current.filter((row) => row.category === name);
    return {
      name,
      count: matches.length,
      vendorSpecific: matches.filter((row) => row.vendorSpecific).length,
      openBriefs: matches.filter((row) => !row.vendorSpecific).length
    };
  }).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const sourceNames = [...new Set(current.map((row) => row.source))];
  const sources = sourceNames.map((source) => ({
    name: sourceLabel(source),
    count: current.filter((row) => row.source === source).length
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const daily = Array.from({ length: days }, (_, index) => {
    const date = new Date(currentStart.getTime() + index * 86_400_000).toISOString().slice(0, 10);
    return { date, count: current.filter((row) => row.createdAt.slice(0, 10) === date).length, vendorApplications: currentVendorApplications.filter(row => clean(row.created_at).slice(0, 10) === date).length };
  });

  return NextResponse.json({
    ok: true,
    generatedAt: now.toISOString(),
    days,
    quarantinedRows,
    pipeline,
    leads: [...currentDetails].sort((a, b) => clean(b.created_at).localeCompare(clean(a.created_at))).slice(0, 100).map(row => ({
      id: row.id,
      createdAt: row.created_at,
      company: clean(row.company_name) || clean(row.vendor_name) || "Company not recorded",
      type: clean(row.request_source).toLowerCase() === "investor-interest" ? "Investor interest" : isVendorApplication(row) ? "Vendor application" : isVendorEnquiry(row) ? "Vendor enquiry" : isBuyerSource(row.request_source) ? "Buyer enquiry" : "General enquiry",
      status: clean(row.status) || "new",
      originPath: classify(row).originPath,
      source: sourceLabel(clean(row.request_source)),
      notification: (row.raw_payload?.FLUIDRWA_NOTIFICATION as { status?: string })?.status || "unknown",
      deliveryEvent: (row.raw_payload?.FLUIDRWA_NOTIFICATION as { lastEvent?: string })?.lastEvent || "",
      canVerifyNotification: Boolean((row.raw_payload?.FLUIDRWA_NOTIFICATION as { messageId?: string })?.messageId)
    })),
    summary: {
      submissions: current.length,
      qualifiedOrLater: qualificationCount(current),
      vendorIntros: current.filter((row) => row.vendorSpecific).length,
      openBriefs: current.filter((row) => !row.vendorSpecific).length,
      uniqueCategories: new Set(current.map((row) => row.category).filter((name) => name !== "Unspecified")).size,
      changePercent: percentChange(current.length, previousBuyerCount)
    },
    vendorApplications: {
      submissions: currentVendorApplications.length,
      previousSubmissions: previousVendorApplications.length,
      qualifiedOrLater: qualificationCount(currentVendorApplications),
      paid: currentVendorApplications.filter(row => clean(row.status) === "paid").length,
      changePercent: percentChange(currentVendorApplications.length, previousVendorApplications.length)
    },
    vendorEnquiries: {
      submissions: currentVendorEnquiries.length,
      qualifiedOrLater: qualificationCount(currentVendorEnquiries)
    },
    investorInterests: {
      submissions: currentInvestorInterests.length,
      previousSubmissions: previousInvestorInterests.length
    },
    daily,
    profiles,
    categories,
    sources,
    recent: current.slice(0, 30).map((row) => ({
      createdAt: row.createdAt,
      status: row.status,
      vendor: row.vendor,
      category: row.category,
      originPath: row.originPath,
      originTitle: row.originTitle,
      source: row.sourceLabel
    }))
  }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PATCH(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!authorized(request)) return NextResponse.json({ ok: false }, { status: 401, headers });
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ ok: false }, { status: 403, headers });
  let input: { id?: string; status?: string };
  try {
    const text = await request.text();
    if (text.length > 2048) return NextResponse.json({ ok: false }, { status: 413, headers });
    input = JSON.parse(text);
  } catch { return NextResponse.json({ ok: false }, { status: 400, headers }); }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input?.id || "") || !["new", "qualified", "proposal_sent", "paid", "lost", "spam", "qa_test"].includes(input?.status || "")) {
    return NextResponse.json({ ok: false, message: "Select a valid lead and stage." }, { status: 400, headers });
  }
  const { url, key } = formStoreConfig();
  if (!url || !key) return NextResponse.json({ ok: false }, { status: 503, headers });
  try {
    const response = await formStoreFetch(`${url.replace(/\/$/, "")}/rest/v1/vendor_intro_requests?id=eq.${input.id}&select=id,status`, {
      method: "PATCH",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
      body: JSON.stringify({ status: input.status, updated_at: new Date().toISOString() })
    });
    if (!response.ok) return NextResponse.json({ ok: false, message: "The stage could not be saved." }, { status: 502, headers });
    const rows = await response.json() as Array<{ id: string; status: string }>;
    if (!rows.length) return NextResponse.json({ ok: false }, { status: 404, headers });
    return NextResponse.json({ ok: true, lead: rows[0] }, { headers });
  } catch { return NextResponse.json({ ok: false }, { status: 502, headers }); }
}

export async function POST(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!authorized(request)) return NextResponse.json({ ok: false }, { status: 401, headers });
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ ok: false }, { status: 403, headers });
  let id: string;
  try {
    const text = await request.text();
    if (text.length > 2048) return NextResponse.json({ ok: false }, { status: 413, headers });
    id = JSON.parse(text)?.id;
    if (!/^[0-9a-f-]{36}$/i.test(id || "")) throw new Error("invalid id");
  } catch { return NextResponse.json({ ok: false }, { status: 400, headers }); }
  const { url, key } = formStoreConfig();
  if (!url || !key || !process.env.RESEND_API_KEY) return NextResponse.json({ ok: false, message: "Email verification is not configured." }, { status: 503, headers });
  const databaseHeaders = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const endpoint = `${url.replace(/\/$/, "")}/rest/v1/vendor_intro_requests?id=eq.${id}`;
  try {
    const read = await formStoreFetch(`${endpoint}&select=raw_payload,updated_at`, { headers: databaseHeaders, cache: "no-store" });
    if (!read.ok) throw new Error("read failed");
    const [row] = await read.json() as Array<{ raw_payload: Record<string, unknown>; updated_at: string }>;
    const receipt = row?.raw_payload?.FLUIDRWA_NOTIFICATION as { messageId?: string; lastEvent?: string; verificationSource?: string } | undefined;
    if (!receipt?.messageId) return NextResponse.json({ ok: false, message: "No email receipt was stored for this submission." }, { status: 409, headers });
    if (receipt.verificationSource === "signed_resend_webhook" && receipt.lastEvent) return NextResponse.json({ ok: true, lastEvent: receipt.lastEvent }, { headers });
    const provider = await fetch(`https://api.resend.com/emails/${encodeURIComponent(receipt.messageId)}`, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` }, cache: "no-store" });
    if (!provider.ok) return NextResponse.json({ ok: false, message: "Delivery history is unavailable with the current email credential. This does not mean delivery failed. Signed delivery updates appear automatically once received." }, { status: 502, headers });
    const email = await provider.json() as { last_event?: string };
    const lastEvent = typeof email.last_event === "string" ? email.last_event.slice(0, 40) : "unknown";
    const update = await formStoreFetch(`${endpoint}&updated_at=eq.${encodeURIComponent(row.updated_at)}&select=id`, {
      method: "PATCH", headers: { ...databaseHeaders, Prefer: "return=representation" },
      body: JSON.stringify({ raw_payload: { ...row.raw_payload, FLUIDRWA_NOTIFICATION: { ...receipt, lastEvent, checkedAt: new Date().toISOString() } }, updated_at: new Date().toISOString() })
    });
    if (!update.ok) throw new Error("receipt write failed");
    if (!(await update.json()).length) return NextResponse.json({ ok: false, message: "The record changed. Reload and try again." }, { status: 409, headers });
    return NextResponse.json({ ok: true, lastEvent }, { headers });
  } catch { return NextResponse.json({ ok: false, message: "The email receipt could not be verified." }, { status: 502, headers }); }
}

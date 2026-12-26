import { POST as saveLead } from "@/app/api/vendor-intro-request/route";
import { d1LeadStoreEnabled } from "@/lib/formStore";
import { formRequestRejection } from "@/lib/formAbuse";
import edition from "./edition.json";

export const runtime = "nodejs";

async function readReport() {
  let bytes: ArrayBuffer;
  if (process.env.NODE_ENV === "development") {
    const { readFile } = await import("node:fs/promises");
    bytes = new Uint8Array(await readFile("public" + edition.asset)).buffer;
  } else {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const { ASSETS } = env as unknown as { ASSETS: { fetch(req: Request): Promise<Response> } };
    const file = await ASSETS.fetch(new Request("https://www.fluidrwa.com" + edition.asset));
    if (!file.ok) throw Error("Missing report");
    bytes = await file.arrayBuffer();
  }
  const key = await crypto.subtle.importKey("raw", Uint8Array.from(atob(edition.key), c => c.charCodeAt(0)), "AES-GCM", false, ["decrypt"]);
  return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
}

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
const error = (message: string, status: number) => Response.json({ message }, { headers, status });
const unavailable = "We couldn't prepare your report. Please try again or email contact@fluidrwa.com.";
const field = (value: unknown) => typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  if (formRequestRejection(request)) return error("Please reload the page and try again.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return error("Expected a form submission.", 415);
  const body = await request.json().catch(() => null);
  const fullName = field(body?.firstName);
  const [firstName, ...rest] = fullName.split(/\s+/);
  const contactEmail = field(body?.email);
  const companyName = field(body?.company);
  if (!firstName || fullName.length > 100 || !companyName || companyName.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail) || contactEmail.length > 254 ||
      body?.website || body?.consent !== true) {
    return error("Please check your name, email, organization and consent.", 400);
  }
  if (!d1LeadStoreEnabled()) return error(unavailable, 503);
  try {
    // Check the file before recording the lead so missing assets don't generate false conversions.
    const pdf = await readReport();
    const forwarded = new Headers(request.headers);
    forwarded.delete("content-length");
    const response = await saveLead(new Request(request.url, { method: "POST", headers: forwarded, body: JSON.stringify({
      firstName, lastName: rest.join(" "), contactEmail, companyName, source: "research-outlook-2027",
      pageUrl: "https://www.fluidrwa.com/reports/web3-ai-outlook-2027",
      projectDescription: "Report request: Web3 & AI Outlook 2027 (Edition 4). Contact details provided for report access only.",
      rawPayload: { REPORT: "web3-ai-outlook-2027", EDITION: 4, CONSENT: "report-access-only" }
    }) }));
    const result = await response.json();
    if (!response.ok) return error(result.message || unavailable, response.status);
    if (!result.ok || !result.requestId) return error(unavailable, 503);
    return new Response(pdf, { headers: {
      ...headers, "Content-Type": "application/pdf", "X-Content-Type-Options": "nosniff",
      "Content-Disposition": 'attachment; filename="FluidRWA-Web3-AI-Outlook-2027.pdf"'
    } });
  } catch {
    return error(unavailable, 503);
  }
}

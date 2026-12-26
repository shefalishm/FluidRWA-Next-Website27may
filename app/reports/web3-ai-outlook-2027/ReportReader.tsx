"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Download, Expand, LoaderCircle, X } from "lucide-react";
import s from "./report.module.css";

const sections = [
  [5, "Web3 and settlement", "Why did Broadridge’s daily repo volume climb 15% in a month while total volume rose just 1.3%?"],
  [17, "AI and venture funding", "See how two financing rounds changed the picture for everyone else raising capital."],
  [28, "Tokenized fund operations", "Which providers keep the register, hold the assets and reconcile the books? We traced the names in 26 funds’ records."],
  [33, "The 2027 outlook", "Which AI contracts will buyers renew? Look at what employees still use after the rollout and how much a completed task costs."],
] as const;

export function Preview() {
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function readPage() {
      const index = sections.findIndex(([p]) => location.hash === "#preview-" + p);
      if (index >= 0) select(index);
    }
    readPage();
    window.addEventListener("hashchange", readPage);
    return () => window.removeEventListener("hashchange", readPage);
  }, []);
  const [page, name] = sections[selected];
  const image = <img src={`/research/outlook-2027/p${page}.webp`} loading="lazy" width="1380" height="975" alt={`Page ${page}: ${name}`} />;
  return <section id="preview" className={s.preview}>
    <div className={s.wrap}>
      <div>
        <h2>Inside the report</h2>
        {sections.map(([number, label, copy], i) =>
          <div key={number} id={`preview-${number}`} className={s.sample}>
            <button type="button" aria-expanded={i === selected} aria-controls="sample-page" onClick={() => select(i)}>
              <small>{String(number).padStart(2,"0")}</small>{label}<ArrowRight size={19} />
            </button>
            {i === selected && <p>{copy}</p>}
          </div>)}
      </div>
      <button type="button" id="sample-page" className={s.spread} onClick={() => dialog.current?.showModal()} aria-label={`Enlarge page ${page}: ${name}`}>
        {image}<span><Expand size={17} /> Enlarge page {page}</span>
      </button>
      <dialog ref={dialog} aria-label={name} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close preview"><X /></button>
        {image}
      </dialog>
    </div>
  </section>;
}

function track(event: string) {
  window.fluidRwaTrackEvent?.(event, { form_type: "report", form_source: "research-outlook-2027" });
}

export function ReportForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");
  const link = useRef<HTMLAnchorElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!url) return;
    link.current?.focus({ preventScroll: true });
    link.current?.click();
    return () => URL.revokeObjectURL(url);
  }, [url]);
  async function requestReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/outlook-download", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), consent: data.has("consent") }),
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok || response.headers.get("content-type") !== "application/pdf") {
        const result = await response.json().catch(() => null);
        throw new Error(result?.message || "We couldn't prepare the PDF. Please try again.");
      }
      const file = await response.blob();
      if (!file.size) throw new Error("The download was interrupted. Please try again.");
      setUrl(URL.createObjectURL(file));
      track("report_access_granted");
    } catch (err) {
      setError(err instanceof Error && err.name === "Error" ? err.message : "The connection was interrupted. Please try again.");
    } finally { setBusy(false); }
  }
  if (url) return <div className={s.form} role="status">
    <CheckCircle2 size={38} color="#158063" />
    <h3>Your report is ready</h3>
    <p>If the download didn’t start, use the button below.</p>
    <a className={s.button} download="FluidRWA-Web3-AI-Outlook-2027.pdf" ref={link} href={url} onClick={() => track("report_download_click")}>Download PDF <Download size={19}/></a>
  </div>;
  return <form className={s.form} method="post" action="/api/outlook-download" onSubmit={requestReport} onFocus={() => { if (!started.current) { started.current = true; track("report_form_start"); } }}>
    <h3>Web3 &amp; AI Outlook 2027</h3>
    <p>PDF · 36 pages · 3.7 MB</p>
    <label>Full name<input name="firstName" autoComplete="name" maxLength={100} required pattern=".*\S.*" /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    <label>Company or organization<input name="company" autoComplete="organization" maxLength={150} required pattern=".*\S.*" /></label>
    <input name="website" type="hidden" autoComplete="off" />
    <label className={s.consent}><input name="consent" type="checkbox" required />
      <span>I agree to FluidRWA using my details to provide this report as described in the <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
    </label>
    {error && <p role="alert">{error}</p>}
    <noscript>Please enable JavaScript to download the report, or email contact@fluidrwa.com.</noscript>
    <button type="submit" className={s.button} disabled={busy}>{busy ? <>Preparing PDF… <LoaderCircle size={19}/></> : <>Download report <Download size={19} /></>}</button>
  </form>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./InsightStrip.module.css";

const fallback = [
  ["UK MPs open inquiry into stablecoins, tokenisation and the digital pound", "https://committees.parliament.uk/committee/158/treasury-committee/news/219771/stablecoins-tokenisation-and-the-digital-pound-new-inquiry-on-digital-assets-in-financial-services-launches/"],
  ["K Bank and SBI plan yen stablecoin transfer tests between Korea and Japan", "https://unchainedcrypto.com/south-koreas-k-bank-taps-japans-sbi-for-yen-stablecoin-transfer-tests/"],
  ["US OCC opens applications for stablecoin issuers", "https://www.coindesk.com/policy/2026/12/14/u-s-application-window-opens-for-stablecoin-issuers-and-occ-urges-rapid-action"],
  ["Jim Chanos questions the returns on AI investment in Bloomberg interview", "/blog/jim-chanos-ai-nvidia-private-credit-interview-analysis"],
  ["Consumer protection comes into focus as AI agents take on payment decisions", "https://www.bis.org/speeches/20261211-innovation-payments-and-finance"]
];

export function InsightStrip() {
  const [{stories, date}, setEdition] = useState({stories:fallback, date:"2026-12-14"});
  useEffect(() => {
    const refresh = async () => {
      try {
        const response = await fetch("/api/top-news");
        if (!response.ok) return;
        const latest = await response.json();
        if (latest.stories?.length === 5 && latest.date >= "2026-12-14") setEdition(latest);
      } catch { /* Keep the dated edition if offline. */ }
    };
    void refresh();
    const timer = window.setInterval(refresh, 15 * 60000);
    return () => window.clearInterval(timer);
  }, []);
  const rail = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const el = rail.current;
    if (!el || !playing || hovered) return;
    let frame = 0, last = performance.now(), offset = el.scrollLeft;
    const move = (now: number) => {
      offset += Math.min(80, now - last) * 0.036;
      last = now;
      el.scrollLeft = offset %= el.scrollWidth / 2;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [playing, hovered]);

  const pause = () => setPlaying(false);
  return (
    <aside className={styles.strip} aria-label="Top 5 news updates" data-nosnippet="">
      <strong>Top 5 News Updates <time dateTime={date}>{new Date(date).toLocaleDateString("en-GB", {day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})}</time></strong>
      <div className={styles.rail} ref={rail} onPointerDown={pause} onFocus={pause}
        onWheel={e => { if (e.deltaX || e.shiftKey) pause(); }}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {[0,1].map(copy => (
          <div key={copy} aria-hidden={copy === 1}>
            {stories.map(([title, url]) => (
              <a key={url} href={url} tabIndex={copy ? -1 : 0}
                onMouseDown={e => { if (copy) e.preventDefault(); }}>{title}</a>
            ))}
          </div>
        ))}
      </div>
      <button title={playing ? "Pause headlines" : "Play headlines"} onClick={() => setPlaying(!playing)}>
        {playing ? <Pause size={16}/> : <Play size={16}/>}
      </button>
    </aside>
  );
}

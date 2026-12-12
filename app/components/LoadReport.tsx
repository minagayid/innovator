"use client";
import { useEffect, useState } from "react";

export function LoadReport() {
  const [report, setReport] = useState("");
  useEffect(() => {
    if (new URLSearchParams(location.search).get("check") !== "mobile") return;
    let timer: number;
    const measure = () => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const paint = performance.getEntriesByName("first-contentful-paint")[0];
      const ms = (n?: number) => n && n > 0 ? Math.round(n) + " ms" : "unavailable";
      const root = document.documentElement;
      setReport([
        "Innovator · local page check", root.clientWidth + " × " + root.clientHeight + " CSS px",
        "First byte · " + ms(nav?.responseStart), "First content · " + ms(paint?.startTime),
        "Load · " + ms(nav?.loadEventEnd),
        "Horizontal overflow · " + Math.max(0, root.scrollWidth - root.clientWidth) + " px",
        "Cache state unknown · results stay here"
      ].join("\n"));
    };
    const schedule = () => { window.clearTimeout(timer); timer = window.setTimeout(measure, 500); };
    if (document.readyState === "complete") schedule();
    window.addEventListener("load", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  if (!report) return null;
  return <aside aria-label="Page measurements" style={{position:"fixed",bottom:12,right:12,zIndex:9999,maxWidth:"calc(100vw - 24px)",boxSizing:"border-box",background:"#102338",color:"white",padding:16,borderRadius:14,font:"14px/1.6 system-ui",whiteSpace:"pre-line",direction:"ltr"}}>
    {report}<br/><button style={{color:"white",padding:8,background:"#166456",borderRadius:6}} onClick={() => location.replace(location.pathname)}>Close check</button>
  </aside>;
}

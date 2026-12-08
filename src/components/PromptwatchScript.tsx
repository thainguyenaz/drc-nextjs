"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  PROMPTWATCH_PROJECT_ID,
  PROMPTWATCH_SCRIPT_SRC,
  isPromptwatchAllowedPath,
  isSafePromptwatchReferrer,
  shouldReportPromptwatchHit,
} from "@/lib/promptwatchScope";

// Promptwatch AI referral analytics, scoped to the educational/blog
// allowlist in src/lib/promptwatchScope.ts (read the rationale there).
//
// Two rules make the scope hold under client-side navigation:
// 1. The vendor script is only ever injected while on an allowed page.
// 2. It is loaded with auto pageview OFF, so it installs no pushState /
//    popstate / hashchange hooks. Every hit is sent from here, and only
//    after shouldReportPromptwatchHit() passes for the current URL. Once
//    loaded, the script stays in memory but is inert on excluded pages.

type PromptwatchClient = { pageView?: () => void };

declare global {
  interface Window {
    pwc?: PromptwatchClient;
    pwcConfig?: { projectId: string; disableAutoPageview: boolean };
  }
}

export default function PromptwatchScript({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const [injected, setInjected] = useState(false);
  const lastReported = useRef<string | null>(null);

  const report = useCallback(() => {
    if (typeof window === "undefined") return;
    const { pathname: p, search, hash, href } = window.location;
    if (!shouldReportPromptwatchHit({ pathname: p, search, hash })) return;
    if (lastReported.current === href) return;
    // First hit of this page load carries document.referrer verbatim.
    if (
      lastReported.current === null &&
      !isSafePromptwatchReferrer(document.referrer, window.location.origin)
    ) {
      return;
    }
    const client = window.pwc;
    if (!client || typeof client.pageView !== "function") return;
    lastReported.current = href;
    client.pageView();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    if (!injected && isPromptwatchAllowedPath(pathname)) {
      // Belt and braces: the client also reads pwcConfig when the
      // data-* attributes are not visible to it.
      window.pwcConfig = {
        projectId: PROMPTWATCH_PROJECT_ID,
        disableAutoPageview: true,
      };
      setInjected(true);
    }
    report();
  }, [enabled, pathname, injected, report]);

  if (!enabled || !injected) return null;

  return (
    <Script
      id="promptwatch-client"
      src={PROMPTWATCH_SCRIPT_SRC}
      strategy="afterInteractive"
      data-project-id={PROMPTWATCH_PROJECT_ID}
      data-disable-auto-pageview="true"
      data-track-clicks="false"
      onLoad={report}
    />
  );
}

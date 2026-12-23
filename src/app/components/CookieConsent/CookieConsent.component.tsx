"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    _uxa?: unknown[];
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

type ConsentState = "unknown" | "accepted" | "rejected";

const CONSENT_KEY = "tet_consent";
const GA_COOKIE_NAMES = ["_ga", "_gid", "_gat"];
const CONTENTSQUARE_COOKIE_NAMES = [
  "_cs_id",
  "_cs_s",
  "_cs_c",
  "_cs_s_ctx",
  "_cs_i",
  "_cs_cvars",
  "_cs_ep",
  "_cs_ex",
  "_cs_t",
  "_cs_same_site",
  "_cs_root-domain",
  "_cs_debug",
];

const removeCookies = (names: string[], prefixes: string[] = []) => {
  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter(Boolean);
  const namesToRemove = new Set([
    ...names,
    ...cookieNames.filter((name) =>
      prefixes.some((prefix) => name.startsWith(prefix)),
    ),
  ]);

  namesToRemove.forEach((name) => {
    document.cookie = `${name}=; Max-Age=0; path=/`;
  });
};

export const CookieConsent = () => {
  const [consent, setConsent] = useState<ConsentState>("unknown");
  const [isVisible, setIsVisible] = useState(false);
  const tagId = process.env.NEXT_PUBLIC_CONTENTSQUARE_TAG_ID;
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);

    if (saved === "true") {
      setConsent("accepted");
      setIsVisible(false);
      return;
    }

    if (saved === "false") {
      setConsent("rejected");
      setIsVisible(false);
      return;
    }

    setConsent("unknown");
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (consent === "accepted") {
      document.cookie = "_cs_optout=; Max-Age=0; path=/";
      if (measurementId) {
        window[`ga-disable-${measurementId}`] = false;
      }
    }

    if (consent === "rejected") {
      document.cookie = "_cs_optout=true; Max-Age=31536000; path=/";
      removeCookies([...CONTENTSQUARE_COOKIE_NAMES, ...GA_COOKIE_NAMES], ["_ga_"]);
      if (measurementId) {
        window[`ga-disable-${measurementId}`] = true;
      }
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
      });
    }
  }, [consent, measurementId]);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "true");
    setConsent("accepted");
    setIsVisible(false);
    document.cookie = "_cs_optout=; Max-Age=0; path=/";
    if (measurementId) {
      window[`ga-disable-${measurementId}`] = false;
    }
    window.gtag?.("consent", "update", {
      analytics_storage: "granted",
    });
  };

  const handleReject = () => {
    localStorage.setItem(CONSENT_KEY, "false");
    setConsent("rejected");
    setIsVisible(false);
  };

  const openPreferences = () => {
    setIsVisible(true);
  };

  return (
    <>
      {consent !== "unknown" && !isVisible && (
        <button
          className="fixed bottom-4 left-4 z-40 rounded-full border-2 border-black bg-white px-3 py-2 text-xs font-semibold text-black shadow-md transition hover:bg-black hover:text-white"
          onClick={openPreferences}
          type="button"
        >
          Cookie settings
        </button>
      )}
      {isVisible && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-black bg-[#f6f0e7] px-4 py-4 shadow-[0_-12px_30px_rgba(0,0,0,0.12)]"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl space-y-2">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-black">
                Cookie preferences
              </p>
              <p className="text-sm leading-6 text-black/80">
                You can choose which non-essential cookies and similar
                technologies you want to allow. Until you accept, optional
                cookies stay blocked.
              </p>
              <p className="text-xs leading-5 text-black/70">
                Read the{" "}
                <Link className="underline" href="/cookie-policy">
                  Cookie Policy
                </Link>{" "}
                or{" "}
                <Link className="underline" href="/privacy-policy">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                className="rounded-full border-2 border-black bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                onClick={handleAccept}
                type="button"
              >
                Accept all optional cookies
              </button>
              <button
                className="rounded-full border-2 border-black bg-transparent px-4 py-2 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                onClick={handleReject}
                type="button"
              >
                Reject optional cookies
              </button>
            </div>
          </div>
        </section>
      )}

      {consent === "accepted" && tagId && (
        <Script
          id="contentsquare"
          strategy="afterInteractive"
          src={`https://t.contentsquare.net/uxa/${tagId}.js`}
        />
      )}
      {consent === "accepted" && measurementId && (
        <>
          <Script id="google-consent-mode" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
window.gtag = function(){window.dataLayer.push(arguments);};
window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });`}
          </Script>
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
          />
          <Script id="google-analytics-config" strategy="afterInteractive">
            {`window.gtag && window.gtag("js", new Date());
window.gtag && window.gtag("config", "${measurementId}", { allow_google_signals: false, anonymize_ip: true });`}
          </Script>
        </>
      )}
    </>
  );
};

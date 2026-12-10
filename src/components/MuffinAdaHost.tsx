"use client";

import { useEffect } from "react";
import { isComponentPreviewPath } from "@/lib/routes";

/**
 * Compiled IIFE from MuffinADA `accessibility-auditor/dist` (2026-11-25).
 * Refresh by copying that file over `public/muffin-ada/accessibility-auditor.js`.
 */
const AUDITOR_SRC = "/muffin-ada/accessibility-auditor.js";

declare global {
  interface Window {
    AccessibilityAuditor?: {
      define?: () => void;
      defineAccessibilityAuditor?: () => void;
    };
  }
}

function mountAuditor(): void {
  const api = window.AccessibilityAuditor;
  if (typeof api?.define === "function") {
    api.define();
  } else if (typeof api?.defineAccessibilityAuditor === "function") {
    api.defineAccessibilityAuditor();
  }

  if (document.querySelector("accessibility-auditor")) return;

  const el = document.createElement("accessibility-auditor");
  el.setAttribute("theme", "dark");
  el.setAttribute("start-collapsed", "true");
  el.setAttribute("standard", "wcag22aa");
  el.setAttribute("ignore", "accessibility-auditor");
  document.body.appendChild(el);
}

/**
 * Loads the MuffinADA auditor on the live site and mounts the right-edge button.
 * Catalog iframes stay clean — the widget would audit the preview, not the page.
 */
export function MuffinAdaHost() {
  useEffect(() => {
    if (isComponentPreviewPath()) return;

    const onReady = () => {
      queueMicrotask(mountAuditor);
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-muffin-ada="auditor"]',
    );
    if (existing) {
      if (customElements.get("accessibility-auditor")) onReady();
      else existing.addEventListener("load", onReady, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = AUDITOR_SRC;
    script.async = true;
    script.dataset.muffinAda = "auditor";
    script.addEventListener("load", onReady, { once: true });
    document.body.appendChild(script);
  }, []);

  return null;
}

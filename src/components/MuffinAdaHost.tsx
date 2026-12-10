"use client";

import { useEffect } from "react";
import { isComponentPreviewPath } from "@/lib/routes";

/**
 * Compiled IIFE from MuffinADA `accessibility-auditor/dist`.
 * Refresh by copying that file over `public/muffin-ada/accessibility-auditor.js`.
 */
const AUDITOR_SRC = "/muffin-ada/accessibility-auditor.js?v=20261209-contrast";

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

function clickOpenMuffinAda(): boolean {
  const host = document.querySelector("accessibility-auditor");
  const root = host?.shadowRoot;
  if (!root) return false;
  const drawer = root.querySelector(".aa-drawer");
  if (drawer?.getAttribute("data-open") === "true") return true;
  const fab = root.querySelector<HTMLButtonElement>(".aa-fab");
  if (!fab) return false;
  fab.click();
  return true;
}

/** Open the drawer the same way the edge button does: a click on that control. */
export function openMuffinAdaDrawer(): void {
  const started = performance.now();
  const tick = () => {
    if (clickOpenMuffinAda()) return;
    if (performance.now() - started > 4000) return;
    window.requestAnimationFrame(tick);
  };

  const script = document.querySelector('script[data-muffin-ada="auditor"]');
  if (script && !customElements.get("accessibility-auditor")) {
    script.addEventListener("load", () => queueMicrotask(tick), { once: true });
    return;
  }
  tick();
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

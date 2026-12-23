"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

interface PageHtmlProps {
  html: string;
  scripts?: string[];
  jsonLd?: string;
}

export default function PageHtml({ html, scripts = [], jsonLd }: PageHtmlProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Intercept internal Next.js route link clicks for smooth client navigation
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#") ||
        anchor.getAttribute("target") === "_blank"
      ) {
        return;
      }
      if (href.startsWith("/")) {
        e.preventDefault();
        router.push(href);
      }
    };

    container.addEventListener("click", handleClick);

    const cleanups: Array<() => void> = [];
    const origSetInterval = window.setInterval;
    const intervals: number[] = [];
    window.setInterval = ((
      handler: TimerHandler,
      timeout?: number,
      ...args: unknown[]
    ) => {
      const id = origSetInterval(handler, timeout, ...args);
      intervals.push(id);
      return id;
    }) as typeof window.setInterval;

    // Execute page-specific inline scripts
    scripts.forEach((code) => {
      try {
        // Strip nav-specific helpers that Navbar.tsx now handles
        const wrapped = `
          (function() {
            var toggleNav = function() {};
            var toggleDropdown = function() {};
            var setActiveNav = function() {};
            ${code}
          })();
        `;
        // Evaluate in global scope so inline onclick="handleForm(...)" handlers find functions
        const fn = new Function(
          "window",
          "document",
          `
          ${code
            .replace(/function\s+(toggleNav|toggleDropdown|setActiveNav)\s*\([^)]*\)\s*\{[\s\S]*?\n\s*\}/g, "")
            .replace(/\bsetActiveNav\s*\(\s*\)\s*;?/g, "")
            .replace(/const\s+navToggle\s*=[\s\S]*?navToggle\.classList\.toggle\([^)]*\);\s*\}\s*\);?/g, "")
            .replace(/navToggle\.addEventListener\([\s\S]*?\}\s*\);?/g, "")
          }
          `
        );
        // Bind top-level function declarations to window for inline HTML event attributes
        const fnNames = Array.from(
          code.matchAll(/function\s+([a-zA-Z0-9_]+)\s*\(/g),
        )
          .map((m) => m[1])
          .filter(
            (n) => !["toggleNav", "toggleDropdown", "setActiveNav"].includes(n),
          );

        const exportCode =
          fnNames.length > 0
            ? `\n${fnNames.map((n) => `if (typeof ${n} === "function") window.${n} = ${n};`).join("\n")}`
            : "";

        const cleaned = code
          .replace(
            /function\s+(toggleNav|toggleDropdown|setActiveNav)\s*\([^)]*\)\s*\{[\s\S]*?\n\s*\}/g,
            "",
          )
          .replace(/\bsetActiveNav\s*\(\s*\)\s*;?/g, "")
          .replace(
            /(?:const\s+navToggle\s*=\s*document\.getElementById\s*\(\s*['"]navToggle['"]\s*\)\s*;?\s*)?navToggle\.addEventListener\s*\(\s*['"]click['"]\s*,\s*\(\s*\)\s*=>\s*\{\s*navToggle\.classList\.toggle\s*\(\s*['"]active['"]\s*\)\s*;?\s*\}\s*\)\s*;?/g,
            "",
          );

        const runner = new Function(`${cleaned}${exportCode}`);
        runner();
        void fn;
      } catch (err) {
        console.error("Page script error:", err);
      }
    });

    window.setInterval = origSetInterval;
    cleanups.push(() => intervals.forEach((id) => clearInterval(id)));

    return () => {
      container.removeEventListener("click", handleClick);
      cleanups.forEach((c) => c());
    };
  }, [router, scripts]);

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      ) : null}
      <div
        ref={containerRef}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}

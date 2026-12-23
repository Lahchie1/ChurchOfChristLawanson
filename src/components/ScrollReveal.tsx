"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTORS = [
  ".section",
  ".service-overview",
  ".thought-section",
  ".quick-info-1",
  ".enquiry-section",
  ".summary-card",
  ".belief-card",
  ".giving-card",
  ".rhythm-card",
  ".sunday-card",
  ".midweek-card",
  ".monthly-card",
  ".guidance-tor-card",
  ".guidance-guideline-item",
  ".guidance-member-card",
  ".ministry-member-item",
  ".leader-card",
  ".archive-item",
  ".category-card",
  ".dashboard-card",
  ".note-item",
  ".connect",
  ".visit-card",
].join(", ");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px",
      },
    );

    targets.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      el.classList.add("reveal-on-scroll");
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-revealed");
      } else {
        el.style.transitionDelay = `${(idx % 4) * 55}ms`;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

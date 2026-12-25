import { useLayoutEffect } from "react";

// Existing class names that fade and slide in as they scroll into view (no markup changes needed).
// To animate another element, add its class here.
const SELECTORS = [
  ".section__header", ".stats__item", ".why__text", ".why__media", ".discover__text", ".discover__media",
  ".program-card", ".group__header", ".school-card", ".resource", 
  ".admission__lead", ".admission__form-title", ".admission__panel",
].join(",");

export default function useScrollReveal(routeKey) {
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("reveal--in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    document.querySelectorAll(SELECTORS).forEach((el) => {
      // Items in the same row/grid appear one after another
      const slot = el.closest("li") ?? el;
      const position = [...slot.parentElement.children].indexOf(slot);
      el.style.setProperty("--reveal-delay", `${Math.min(position, 5) * 70}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [routeKey]);
}
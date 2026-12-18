'use client'
import { useEffect } from "react";

export default function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector("[data-header]");
    if (!header) return;

    const update = () => {
      header.toggleAttribute("data-compact", window.scrollY > 50);
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const section = document.getElementById(href.slice(1));
      if (!section) return;

      event.preventDefault();
      event.stopPropagation();

      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const top =
        href === "#hero"
          ? 0
          : Math.max(
              0,
              section.getBoundingClientRect().top + window.scrollY - margin,
            );
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", href);
      const menuButton = header.querySelector(
        "[data-menu-button]",
      ) as HTMLElement | null;
      if (menuButton?.getAttribute("aria-expanded") === "true") {
        menuButton.click();
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}

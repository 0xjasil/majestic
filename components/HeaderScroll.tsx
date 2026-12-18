'use client'
import { useEffect } from "react";

export default function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector("[data-header]");
    if (!header) return;

    const sectionIds = ["hero", "menu", "about", "the-brewery", "faq", "contact"];
    let currentActive = "hero";

    const getActiveId = () => {
      const items = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return {
            name: id,
            top: rect.top + window.scrollY,
            height: el.offsetHeight,
          };
        })
        .filter(Boolean) as { name: string; top: number; height: number }[];

      const state = {
        top: window.scrollY,
        windowHeight: window.innerHeight,
        documentHeight: document.documentElement.scrollHeight,
      };

      let found: string | null = null;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const bottom = item.top + item.height;
        const start =
          item.top === 0 ? 0 : item.top - state.windowHeight / 2;
        const isLast = i === items.length - 1;
        const end = isLast
          ? state.documentHeight
          : bottom === state.documentHeight
            ? state.documentHeight
            : bottom - state.windowHeight / 2;
        if (state.top >= start && state.top < end) {
          found = item.name;
          break;
        }
      }

      if (!found) {
        // Fall back to the section closest to the viewport center so the
        // marker always has a target (covers gaps between short sections).
        const center = state.top + state.windowHeight / 2;
        let best: { name: string; dist: number } | null = null;
        for (const item of items) {
          const mid = item.top + item.height / 2;
          const dist = Math.abs(mid - center);
          if (!best || dist < best.dist) best = { name: item.name, dist };
        }
        found = best ? best.name : null;
      }

      if (found) currentActive = found;
      return currentActive;
    };

    const setActive = (id: string) => {
      header.querySelectorAll('a[href^="#"]').forEach((link) => {
        const anchor = link as HTMLAnchorElement;
        if (anchor.getAttribute("href") === `#${id}`) {
          anchor.setAttribute("aria-current", "page");
        } else {
          anchor.removeAttribute("aria-current");
        }
      });

      const marker = header.querySelector(
        "[data-nav-marker]",
      ) as HTMLElement | null;
      const activeLink = header.querySelector(
        `nav[data-nav="header"] a[href="#${id}"]`,
      ) as HTMLAnchorElement | null;
      if (marker && activeLink) {
        const nav = marker.offsetParent as HTMLElement | null;
        if (nav) {
          const linkRect = activeLink.getBoundingClientRect();
          const navRect = nav.getBoundingClientRect();
          const x =
            linkRect.left -
            navRect.left +
            linkRect.width / 2 -
            marker.offsetWidth / 2;
          marker.style.transform = `translate(${x}px, 0px)`;
        }
      }
    };

    const update = () => {
      header.toggleAttribute("data-compact", window.scrollY > 50);
      setActive(getActiveId());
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

      setActive(href.slice(1));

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

    const menuButton = header.querySelector(
      "[data-menu-button]",
    ) as HTMLElement | null;
    const mobileMenu = document.getElementById("mobile-menu");

    const setMenuOpen = (open: boolean) => {
      if (!menuButton || !mobileMenu) return;
      mobileMenu.dataset.state = open ? "open" : "closed";
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        mobileMenu.removeAttribute("inert");
        document.body.style.overflow = "hidden";
      } else {
        mobileMenu.setAttribute("inert", "");
        document.body.style.overflow = "";
      }
    };

    const onMenuButtonClick = (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      setMenuOpen(mobileMenu?.dataset.state !== "open");
    };

    if (menuButton) {
      menuButton.addEventListener("click", onMenuButtonClick);
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenu?.dataset.state === "open") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("click", onClick, true);
      if (menuButton) {
        menuButton.removeEventListener("click", onMenuButtonClick);
      }
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, []);
  return null;
}

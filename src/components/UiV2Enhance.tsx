import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Adds gentle reveal-on-scroll to cards/sections across all pages. */
export function UiV2Enhance() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".trip-card, .escape-card, .esc, .way-card, .why-card, .faq-item, .section-head",
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("nn-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => {
      el.classList.add("nn-reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

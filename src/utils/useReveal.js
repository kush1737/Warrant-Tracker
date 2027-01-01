import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Scroll animations with GSAP ScrollTrigger. Mark elements with an attribute:
//   data-reveal -> fades and slides up when it scrolls into view
//   data-bar    -> a bar that grows from the left when it scrolls into view
//   data-line   -> a line that fills up while the user scrolls (scrub)
// `scope` is a ref to the page, `deps` re-runs it after data has loaded.
export default function useReveal(scope, deps = []) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = scope.current;

    const ctx = gsap.context(() => {
      root.querySelectorAll("[data-reveal]").forEach((el) => {
        if (el.dataset.done) return; // already shown once, do not replay
        gsap.from(el, {
          opacity: 0, y: 40, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true, onEnter: () => (el.dataset.done = "1") },
        });
      });

      root.querySelectorAll("[data-bar]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0, transformOrigin: "left center", duration: 1, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });

      root.querySelectorAll("[data-line]").forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, {
          scaleY: 1, transformOrigin: "top center", ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 65%", scrub: true },
        });
      });
    }, scope);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

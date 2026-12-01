import { useEffect, useState } from "react";

export default function ScrollEffect() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId: number | null = null;

    const updateMotion = () => {
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight - vh;
      const scrollY = window.scrollY;

      setProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
      );

      const items = document.querySelectorAll<HTMLElement>("[data-scroll-item]");
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.getAttribute("data-speed") || "0.05");
        const axis = el.getAttribute("data-axis") || "y";
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-vh, Math.min(vh, centerOffset));
        const shift = -clamped * speed;

        if (axis === "x") {
          el.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        } else {
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      });

      rafId = null;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateMotion);
      }
    };

    updateMotion();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[#EC4899] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
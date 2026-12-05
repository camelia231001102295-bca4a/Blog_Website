import { useEffect } from "react";

// Cursor-reactive effects:
//  - halftone dots glow under the cursor (--mx / --my)
//  - cards tilt toward the pointer and get a light spot (--rx / --ry / --px / --py)
//  - every click drops a small ink splat
export default function usePointerFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;

    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", e.clientX + "px");
        root.style.setProperty("--my", e.clientY + "px");

        const card = e.target.closest && e.target.closest(".card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--px", x * 100 + "%");
        card.style.setProperty("--py", y * 100 + "%");
        card.style.setProperty("--ry", (x - 0.5) * 10 + "deg");
        card.style.setProperty("--rx", (0.5 - y) * 8 + "deg");
      });
    };

    const onOut = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    };

    const onDown = (e) => {
      const dot = document.createElement("span");
      dot.className = "splat";
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      document.body.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    };

    window.addEventListener("pointerdown", onDown);
    if (hasMouse) {
      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerout", onOut);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);
}
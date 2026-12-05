import { useEffect, useRef } from "react";
import lottie from "lottie-web/build/player/esm/lottie_light.min.js";

/**
 * Reusable Lottie SVG animation wrapper powered by lottie-web.
 * Handles React StrictMode cleanup and respects prefers-reduced-motion.
 */
export default function LottieAnimation({
  animationData,
  loop = true,
  autoplay = true,
  className = "",
  ariaLabel,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !animationData) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const animation = lottie.loadAnimation({
      container,
      renderer: "svg",
      loop: prefersReducedMotion ? false : loop,
      autoplay: prefersReducedMotion ? false : autoplay,
      animationData,
    });

    if (prefersReducedMotion) {
      animation.goToAndStop(0, true);
    }

    return () => {
      animation.destroy();
    };
  }, [animationData, loop, autoplay]);

  return (
    <div
      ref={containerRef}
      className={className}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    />
  );
}

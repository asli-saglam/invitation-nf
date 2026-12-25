import gsap from "gsap";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const wipeMask = {
  maskImage: "linear-gradient(90deg, #000 0 40%, transparent 60%)",
  webkitMaskImage: "linear-gradient(90deg, #000 0 40%, transparent 60%)",
  maskSize: "250% 100%",
  webkitMaskSize: "250% 100%",
  maskPosition: "100% 0%",
  webkitMaskPosition: "100% 0%",
} as const;

export function clearWipe(targets: gsap.TweenTarget) {
  const nodes = gsap.utils.toArray<HTMLElement>(targets);
  nodes.forEach((node) => {
    node.style.maskImage = "";
    node.style.setProperty("-webkit-mask-image", "");
    node.style.maskSize = "";
    node.style.setProperty("-webkit-mask-size", "");
    node.style.maskPosition = "";
    node.style.setProperty("-webkit-mask-position", "");
  });
}

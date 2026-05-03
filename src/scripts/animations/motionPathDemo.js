import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);

if (typeof window !== "undefined") {
  const mover = document.querySelector("[data-gsap='motion-path']");
  const pathEl = document.querySelector("#motion-path-svg path");

  if (mover && pathEl) {
    gsap.to(mover, {
      duration: 4,
      repeat: -1,
      ease: "none",
      motionPath: {
        path: pathEl,
        align: pathEl,
        autoRotate: true,
        alignOrigin: [0.5, 0.5],
      },
    });
  }
}

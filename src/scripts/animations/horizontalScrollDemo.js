import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== "undefined") {
  const wrapper = document.querySelector("[data-gsap='horizontal-scroll']");

  if (wrapper) {
    const track = wrapper.querySelector(".h-scroll-track");

    if (track) {
      const totalWidth = track.scrollWidth - wrapper.clientWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
    }
  }
}

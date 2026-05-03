import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== "undefined") {
  const pinSection = document.querySelector("[data-gsap='pinned']");

  if (pinSection) {
    const content = pinSection.querySelector(".pinned-content");
    const items = pinSection.querySelectorAll(".pinned-item");

    if (content && items.length) {
      ScrollTrigger.create({
        trigger: pinSection,
        start: "top top",
        end: "+=600",
        pin: content,
        pinSpacing: true,
      });

      items.forEach((item, i) => {
        gsap.from(item, {
          opacity: 0,
          x: 60,
          duration: 0.6,
          delay: i * 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 75%",
          },
        });
      });
    }
  }
}

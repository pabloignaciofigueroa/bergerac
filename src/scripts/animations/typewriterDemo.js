import { gsap } from "gsap";

if (typeof window !== "undefined") {
  const elements = document.querySelectorAll("[data-gsap='typewriter']");

  if (elements.length) {
    elements.forEach((el) => {
      const text = el.textContent || "";
      el.textContent = "";

      const cursor = document.createElement("span");
      cursor.classList.add("typewriter-cursor");
      cursor.textContent = "|";
      el.appendChild(cursor);

      gsap.to(cursor, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
      });

      const chars = text.split("");
      let i = 0;

      const tick = () => {
        if (i < chars.length) {
          el.insertBefore(document.createTextNode(chars[i]), cursor);
          i++;
          gsap.delayedCall(0.06 + Math.random() * 0.04, tick);
        }
      };

      gsap.delayedCall(0.5, tick);
    });
  }
}

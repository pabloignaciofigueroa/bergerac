import { gsap } from "gsap";

if (typeof window !== "undefined") {
  const items = document.querySelectorAll("[data-gsap='text-hover-image']");

  if (items.length) {
    const preview = document.createElement("div");
    preview.className = "hover-image-preview";
    preview.innerHTML = '<img src="" alt="" class="hover-image-preview__img" />';
    document.body.appendChild(preview);

    const img = preview.querySelector("img");
    gsap.set(preview, { autoAlpha: 0, scale: 0.85 });

    const onMove = (e) => {
      gsap.to(preview, {
        x: e.clientX + 20,
        y: e.clientY - preview.offsetHeight / 2,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    items.forEach((item) => {
      const src = item.getAttribute("data-preview-src") || "";

      item.addEventListener("mouseenter", () => {
        if (src && img) img.src = src;
        gsap.to(preview, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
        window.addEventListener("mousemove", onMove);
      });

      item.addEventListener("mouseleave", () => {
        gsap.to(preview, {
          autoAlpha: 0,
          scale: 0.85,
          duration: 0.25,
          ease: "power2.in",
        });
        window.removeEventListener("mousemove", onMove);
      });
    });
  }
}

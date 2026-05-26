import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  { src: "src\\assets\\eve.png", title: "Eve" },
  { src: "src\\assets\\eve1.png", title: "Stellar Blade" },
  { src: "src\\assets\\eve2.png", title: "Lilly" },
  { src: "src\\assets\\eve3.png", title: "Tachy" },
  { src: "src\\assets\\eve4.png", title: "Raven" },
];

export const RevisionGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const parentRef = useRef(null);
  const wrapperRef = useRef(null);
  const boxesContainerRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const boxes = boxesContainerRef.current.filter(Boolean);

    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      boxes.forEach((box, index: number) => {
        const rect = box!.getBoundingClientRect();
        const boxCenter = rect.top + rect.height / 2;

        const distance = Math.abs(viewportCenter - boxCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });
      setActiveIndex(closestIndex);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(
    () => {
      const imageHeightInPx = window.innerHeight * 0.5;
      const gapInPx = window.innerHeight * 0.12;
      const step = imageHeightInPx + gapInPx;
      const centerY = window.innerHeight * 0.5 - imageHeightInPx * 0.5;

      const boxes = boxesContainerRef.current.filter(Boolean);
      if (boxes.length === 0) return;

      gsap.set(wrapperRef.current, { y: centerY });
      gsap.set(boxes[0], { scale: 1.5 });
      boxes.slice(1).forEach((box) => gsap.set(box, { scale: 0.5 }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: parentRef.current,
          start: "top top",
          end: `+=${(IMAGES.length - 1) * 500}`,
          pin: true,
          scrub: 0.5,
        },
        defaults: { ease: "none" },
      });

      for (let i = 1; i < IMAGES.length; i++) {
        tl.to(wrapperRef.current, { y: centerY - i * step, duration: 1 })
          .to(
            boxes[i - 1],
            {
              scale: 0.5,
              duration: 1,
            },
            "<",
          )
          .to(
            boxes[i],
            {
              scale: 1.5,
              duration: 1,
            },
            "<",
          );
      }
    },
    { scope: parentRef },
  );

  return (
    <section ref={parentRef} className="h-screen overflow-hidden relative">
      <div ref={wrapperRef} className="flex flex-col items-center gap-[12svh]">
        {IMAGES.map((src, index: number) => (
          <div
            key={index}
            ref={(el) => {
              boxesContainerRef.current[index] = el;
            }}
            className="w-[45vw]"
          >
            <div className="overflow-hidden rounded-lg h-[50vh]">
              <img
                src={src.src}
                alt={src.title}
                className="object-cover size-full"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between w-full absolute top-1/2 -translate-y-1/2 px-16">
        <span className="text-7xl text-white">{IMAGES[activeIndex].title}</span>
        <span className="text-5xl text-white">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
};

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import eve from "../assets/eve.png";
import eve1 from "../assets/eve1.png";
import eve2 from "../assets/eve2.png";
import eve3 from "../assets/eve3.png";
import eve4 from "../assets/eve4.png";

const slides = [
  { image: eve, heading: "Awaken" },
  { image: eve1, heading: "Discover" },
  { image: eve2, heading: "Wander" },
  { image: eve3, heading: "Reflect" },
  { image: eve4, heading: "Ascend" },
];

export const Slideshow = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const headingRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      const total = slides.length;

      gsap.set(imageRefs.current, {
        clipPath: "inset(0 0 0 100%)",
        filter: "brightness(0)",
        zIndex: 0,
      });
      gsap.set(imageRefs.current[0], {
        clipPath: "inset(0 0 0 0%)",
        filter: "brightness(1)",
        zIndex: 1,
      });

      gsap.set(headingRefs.current, { yPercent: 100, opacity: 0 });
      gsap.set(headingRefs.current[0], { yPercent: 0, opacity: 1 });

      const tl = gsap.timeline({
        repeat: -1,
        defaults: { duration: 1.4, ease: "power3.inOut" },
      });

      let current = 0;
      for (let i = 0; i < total; i++) {
        const cur = current;
        const next = (current + 1) % total;

        tl.to({}, { duration: 1.6 });

        tl.set(imageRefs.current[next], { zIndex: 2 });
        tl.to(imageRefs.current[cur], { filter: "brightness(0)" });
        tl.to(
          imageRefs.current[next],
          { clipPath: "inset(0 0 0 0%)", filter: "brightness(1)" },
          "<",
        );
        tl.to(headingRefs.current[cur], { yPercent: -100, opacity: 0 }, "<");
        tl.to(headingRefs.current[next], { yPercent: 0, opacity: 1 }, "<");

        tl.set(imageRefs.current[cur], {
          clipPath: "inset(0 0 0 100%)",
          filter: "brightness(0)",
          zIndex: 0,
        });
        tl.set(imageRefs.current[next], { zIndex: 1 });
        tl.set(headingRefs.current[cur], { yPercent: 100, opacity: 0 });

        current = next;
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {slides.map((slide, i) => (
        <img
          key={i}
          ref={(el) => {
            imageRefs.current[i] = el;
          }}
          src={slide.image}
          alt={slide.heading}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ))}

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <h1 className="relative overflow-hidden text-center text-[12vw] font-bold uppercase leading-none tracking-tight text-white mix-blend-difference">
          {slides.map((slide, i) => (
            <span
              key={i}
              ref={(el) => {
                headingRefs.current[i] = el;
              }}
              className="absolute inset-0 flex items-center justify-center whitespace-nowrap"
            >
              {slide.heading}
            </span>
          ))}
          <span className="invisible">{slides[0].heading}</span>
        </h1>
      </div>
    </div>
  );
};

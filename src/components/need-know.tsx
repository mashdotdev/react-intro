import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { src: "src\\assets\\eve.png", height: "150vh" },
  { src: "src\\assets\\eve2.png", height: "250vh" },
  { src: "src\\assets\\eve3.png", height: "100vh" },
  { src: "src\\assets\\eve4.png", height: "170vh" },
];

export const NeedKnow = () => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const innersRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const sections = sectionsRef.current.filter(Boolean);
    const inners = innersRef.current.filter(Boolean);

    sections.forEach((section, index: number) => {
      const inner = inners[index];

      if (index > 0) {
        gsap.set(inner, {
          rotation: 30,
        });
        gsap.to(inner, {
          rotation: 0,
          duration: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top 25%",
            scrub: true,
          },
        });
      }

      if (index < sections.length - 1) {
        ScrollTrigger.create({
          trigger: section,
          start: "bottom bottom",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });
      }
    });
  });

  return (
    <main className="relative overflow-x-clip">
      {SECTIONS.map(({ height, src }, index: number) => (
        <section
          ref={(el) => {
            sectionsRef.current[index] = el;
          }}
          style={{ height }}
        >
          <div
            ref={(el) => {
              innersRef.current[index] = el;
            }}
            className="size-full relative origin-bottom-left"
          >
            <img
              src={src}
              alt={`section ${index}`}
              className="size-full object-cover"
            />
          </div>
        </section>
      ))}
    </main>
  );
};

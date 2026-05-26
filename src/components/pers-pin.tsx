import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  "src\\assets\\eve.png",
  "src\\assets\\eve1.png",
  "src\\assets\\eve2.png",
];

export const PerspectivePin = () => {
  const containerRef = useRef(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useGSAP(
    () => {
      const sections = sectionsRef.current.filter(Boolean);

      if (sections.length === 0 || !containerRef.current) return;

      const lastSection = sections[sections.length - 1];

      sections.forEach((section, index: number) => {
        const nextSection = sections[index + 1];

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          endTrigger: lastSection,
          end: "top top",
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        if (nextSection) {
          ScrollTrigger.create({
            trigger: nextSection,
            start: "top bottom-=10%",
            end: "top top",
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const isEven = index % 2 === 0;

              gsap.set(section, {
                scale: 1 - progress * 0.4,
                borderRadius: progress * 80,
                visibility: progress > 0.99 ? "hidden" : "visible",
                rotate: isEven ? progress * -10 : progress * 10,
              });
            },
          });
        }
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="relative">
      {SECTIONS.map((src, index: number) => (
        <div
          ref={(el) => {
            sectionsRef.current[index] = el;
          }}
          className="h-screen w-full overflow-hidden"
        >
          <img
            key={index}
            src={src}
            className="object-cover size-full scale-150"
          />
        </div>
      ))}
    </section>
  );
};

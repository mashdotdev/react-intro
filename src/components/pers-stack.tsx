import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  "src\\assets\\eve.png",
  "src\\assets\\eve1.png",
  "src\\assets\\eve2.png",
  "src\\assets\\eve3.png",
  "src\\assets\\eve4.png",
];

const PersStack = () => {
  const containerRef = useRef(null);
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);

  useGSAP(
    () => {
      const sections = sectionsRef.current.filter(Boolean);
      const images = imagesRef.current.filter(Boolean);

      if (!containerRef.current || sections.length === 0) return;

      const lastSection = sections[sections.length - 1];

      sections.forEach((section, index: number) => {
        const nextSection = sections[index + 1];
        const nextImage = images[index + 1];

        if (index > 0) {
          gsap.set(section, {
            transformPerspective: 1000,
            rotationX: 30,
          });
        }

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
          const image = images[index];

          ScrollTrigger.create({
            trigger: nextSection,
            start: "top bottom-=10%",
            end: "top top",
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const eased = gsap.parseEase("power3.inOut")(progress);
              gsap.set(nextSection, {
                rotationX: 50 - eased * 50,
              });

              if (nextImage) {
                gsap.set(nextImage, {
                  scale: 1.5 - progress * 0.5,
                });
              }

              if (index === 0) {
                gsap.set(image, {
                  scale: 1.5 - progress * 0.5,
                });
              }
            },
          });
        }
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="overflow-x-clip ">
      {IMAGES.map((src, index: number) => (
        <div
          ref={(el) => {
            sectionsRef.current[index] = el;
          }}
          key={`${src}-${index}`}
          className="h-screen w-full relative overflow-hidden origin-top"
        >
          <img
            ref={(el) => {
              imagesRef.current[index] = el;
            }}
            src={src}
            className="size-full object-cover scale-150"
          />
        </div>
      ))}
    </section>
  );
};

export default PersStack;

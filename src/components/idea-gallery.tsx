import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  { src: "src\\assets\\b1.jpg", title: "Bugatti" },
  { src: "src\\assets\\b2.jpg", title: "Bugatti" },
  { src: "src\\assets\\b2.jpg", title: "Bugatti" },
  { src: "src\\assets\\b4.jpg", title: "Bugatti" },
  { src: "src\\assets\\b5.jpg", title: "Bugatti" },
  { src: "src\\assets\\b6.jpg", title: "Bugatti" },
];

export const IdeaGallery = () => {
  const imagesBoxesRef = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const parentRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const imageWidth = window.innerWidth * 0.185; // matches lg:w-[18.5vw]
    const gap = window.innerHeight * 0.01; // matches gap-[1svh]
    const step = imageWidth + gap;
    const centerX = window.innerWidth * 0.5 - imageWidth * 0.5;

    // first image starts centered and at peak scale
    gsap.set(containerRef.current, { x: centerX });
    gsap.set(imagesBoxesRef.current[0], {
      scale: 1.5,
      boxShadow: "0px 20px 60px rgba(0,0,0,0.8)",
    });
    imagesBoxesRef.current
      .slice(1)
      .forEach((el) =>
        gsap.set(el, { scale: 0.5, boxShadow: "0px 0px 0px rgba(0,0,0,0)" }),
      );

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parentRef.current,
        start: "top top",
        end: `+=${(IMAGES.length - 1) * 500}`,
        scrub: 0.5,
        pin: true,
        markers: true,
      },
    });

    for (let i = 1; i < IMAGES.length; i++) {
      tl.to(containerRef.current, {
        x: centerX - i * step,
        ease: "none",
        duration: 1,
      })
        .to(
          imagesBoxesRef.current[i - 1],
          {
            scale: 0.5,
            ease: "none",
            duration: 1,
            boxShadow: "0px 0px 0px rgba(0,0,0,0)",
          },
          "<",
        )
        .to(
          imagesBoxesRef.current[i],
          {
            scale: 1.5,
            ease: "none",
            duration: 1,
            boxShadow: "0px 20px 60px rgba(0,0,0,0.8)",
          },
          "<",
        );
    }
  }, []);

  return (
    <section
      ref={parentRef}
      className="h-screen overflow-hidden bg-white text-black"
    >
      <div
        ref={containerRef}
        className="flex size-full items-center gap-[1svh]"
      >
        {IMAGES.map(({ src }, index: number) => (
          <div
            ref={(el) => {
              imagesBoxesRef.current[index] = el;
            }}
            key={index}
            className="shrink-0 h-fit w-[45vw] items-center justify-center overflow-hidden lg:w-[18.5vw]"
          >
            <div className="overflow-hidden h-[25svh] w-full rounded-xl">
              <img src={src} className="size-full object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

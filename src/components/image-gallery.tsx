import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { src: "src\\assets\\eve.png", name: "Eve" },
  { src: "src\\assets\\eve1.png", name: "Lilly" },
  { src: "src\\assets\\eve2.png", name: "Stellar" },
  { src: "src\\assets\\eve3.png", name: "Blade" },
  { src: "src\\assets\\eve4.png", name: "Adam" },
];

export const ImageGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const listContainersRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const containers = listContainersRef.current.filter(Boolean);
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      containers.forEach((ref, index) => {
        const rect = ref!.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;

        const distance = Math.abs(viewportCenter - elementCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useGSAP(() => {
    const listContainers = listContainersRef.current.filter(Boolean);

    listContainers.forEach((lc) => {
      const scaleTl = gsap.timeline({
        scrollTrigger: {
          trigger: lc,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
          markers: true,
        },
      });

      scaleTl
        .fromTo(lc, { scale: 0.5 }, { scale: 2, ease: "none" })
        .to(lc, { scale: 0.5, ease: "none" });
    });
  });

  return (
    <section className="my-[36.25vh] flex items-center w-full flex-col gap-[18.5svh] relative">
      {PROJECTS.map(({ name, src }, index: number) => (
        <div
          ref={(el) => {
            listContainersRef.current[index] = el;
          }}
          key={index}
          className="flex h-fit w-[45vw] items-center overflow-hidden lg:w-[12.5vw]"
        >
          <div className="overflow-hidden rounded-3xl h-[27.5svh]">
            <img src={src} alt={name} className="object-cover size-full" />
          </div>
        </div>
      ))}
      <div className="fixed text-4xl font-semibold text-white flex items-center justify-between top-1/2 -translate-y-1/2 w-full px-16 capitalize">
        <span>{PROJECTS[activeIndex].name}</span>
        <span>{String(activeIndex + 1).padStart(2, "0")}</span>
      </div>
    </section>
  );
};

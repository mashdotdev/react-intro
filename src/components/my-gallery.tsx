import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { src: "src\\assets\\eve.png", title: "Eve", backgroundColor: "#7C616C" },
  {
    src: "src\\assets\\eve1.png",
    title: "Stellar",
    backgroundColor: "#D1B1CB",
  },
  { src: "src\\assets\\eve2.png", title: "Blade", backgroundColor: "#DDCAD9" },
  { src: "src\\assets\\eve3.png", title: "Lilly", backgroundColor: "#DF928E" },
  { src: "src\\assets\\eve4.png", title: "Tachy", backgroundColor: "#EAD2AC" },
];

export const MyGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const parentRef = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listContainersRef = useRef<(HTMLDivElement | null)[]>([]);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const listoContainers = listContainersRef.current.filter(Boolean);
    const wrapper = wrapperRef.current;

    const handleScroll = () => {
      const wrapperRect = wrapper!.getBoundingClientRect();
      const wrapperCenter = wrapperRect.top + wrapperRect.height / 2;

      let closestIndex = 0;
      let minDistance = Infinity;

      listoContainers.forEach((ref, index: number) => {
        const rect = ref!.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;

        const distance = Math.abs(wrapperCenter - elementCenter);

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

  useGSAP(() => {
    const imageHeight = window.innerHeight * 0.175; // matches h-[17.5svh]
    const gap = window.innerHeight * 0.18; // matches gap-[18svh]
    const step = imageHeight + gap;
    const centerY = window.innerHeight * 0.5 - imageHeight * 0.5;

    // first image starts centered and at peak scale
    gsap.set(containerRef.current, { y: centerY });
    gsap.set(listContainersRef.current[0], { scale: 2 });
    listContainersRef.current
      .slice(1)
      .forEach((el) => gsap.set(el, { scale: 0.5, opacity: 0 }));

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: parentRef.current,
        start: "top top",
        end: `+=${(PROJECTS.length - 1) * 500}`,
        pin: true,
        scrub: 0.5,
        markers: true,
      },
    });

    for (let i = 1; i < PROJECTS.length; i++) {
      // all three run in parallel: translate container, scale out old, scale in new
      masterTl
        .to(containerRef.current, {
          y: centerY - i * step,
          ease: "none",
          duration: 1,
        })
        .to(
          listContainersRef.current[i - 1],
          { scale: 0.5, ease: "none", duration: 1, opacity: 0 },
          "<",
        )
        .to(
          listContainersRef.current[i],
          { scale: 2, ease: "none", duration: 1, opacity: 1 },
          "<",
        );
    }
  });

  useGSAP(() => {
    gsap.fromTo(
      titleRef.current,
      { yPercent: 100 },
      { yPercent: 0, ease: "none" },
    );

    gsap.to("body", {
      backgroundColor: PROJECTS[activeIndex].backgroundColor,
      duration: 2,
      ease: "none",
    });
  }, [activeIndex]);

  return (
    <section ref={parentRef} className="h-screen flex overflow-hidden">
      <div className="flex-1 text-white flex items-center justify-center">
        <div className="flex flex-col overflow-hidden">
          <span className="text-xl leading-none">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span ref={titleRef} className="text-9xl leading-none capitalize">
            {PROJECTS[activeIndex].title}
          </span>
        </div>
      </div>
      <div ref={wrapperRef} className="flex-1 overflow-hidden">
        <div
          ref={containerRef}
          className="flex flex-col items-center gap-[18svh]"
        >
          {PROJECTS.map(({ src }, index) => (
            <div
              key={index}
              ref={(el) => {
                listContainersRef.current[index] = el;
              }}
              className="flex h-fit w-[45vw] items-center overflow-hidden lg:w-[12.5vw]"
            >
              <div className="overflow-hidden rounded-3xl h-[17.5svh]">
                <img src={src} className="object-cover size-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

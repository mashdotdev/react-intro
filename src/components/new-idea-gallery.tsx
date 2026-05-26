import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  {
    src: "src\\assets\\eve.png",
    title: "eve",
    description: "Knowing the enemy is often the first step in defeating it",
  },
  {
    src: "src\\assets\\eve1.png",
    title: "eve",
    description: "some description here",
  },
  {
    src: "src\\assets\\eve2.png",
    title: "lilly",
    description: "o jaana keh raha ha dil o jaana",
  },
  {
    src: "src\\assets\\eve3.png",
    title: "tachy",
    description: "O raaje bachia churayya 12 saal",
  },
  {
    src: "src\\assets\\eve4.png",
    title: "raven",
    description: "A1s maal ek dam taapo taap",
  },
  {
    src: "src\\assets\\b1.jpg",
    title: "Bugatti Black",
    description: "full op in the chat a1 taapo tap",
  },
  {
    src: "src\\assets\\b2.jpg",
    title: "Bugatti",
    description: "black op in the chat",
  },
];
export const NewIdeaGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const parentRef = useRef(null);
  const wrapperRef = useRef(null);
  const boxesContainer = useRef<(HTMLDivElement | null)[]>([]);
  const bannerImageRef = useRef<HTMLImageElement>(null);
  const prevImageRef = useRef<HTMLImageElement>(null);
  const [prevIndex, setPrevIndex] = useState(0);

  useEffect(() => {
    const boxes = boxesContainer.current.filter(Boolean);

    const handleCenterImage = () => {
      const viewportWidthCenter = window.innerWidth / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      boxes.forEach((box, index: number) => {
        gsap.set(box, { borderColor: "transparent" });

        const rect = box!.getBoundingClientRect();
        const boxCenter = rect.left + rect.width / 2;
        const distance = Math.abs(viewportWidthCenter - boxCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      gsap.set(boxes[closestIndex], { borderColor: "white" });
      setActiveIndex(closestIndex);
    };

    handleCenterImage();

    window.addEventListener("scroll", handleCenterImage, { passive: true });

    return () => window.removeEventListener("scroll", handleCenterImage);
  }, []);

  useGSAP(() => {
    const boxes = boxesContainer.current.filter(Boolean);

    const boxWidthInPx = window.innerWidth * 0.2;
    const gapInPx = window.innerWidth * 0.12;
    const step = boxWidthInPx + gapInPx;
    const centerX = window.innerWidth * 0.5 - boxWidthInPx * 0.5;

    gsap.set(wrapperRef.current, { x: centerX });
    gsap.set(boxes[0], { borderColor: "white" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parentRef.current,
        start: "top top",
        end: `+=${(IMAGES.length - 1) * 500}`,
        scrub: 1,
        pin: true,
      },
      defaults: {
        ease: "none",
        duration: 1,
      },
    });

    for (let i = 1; i < IMAGES.length; i++) {
      tl.to(wrapperRef.current, { x: centerX - i * step });
    }
  });

  useGSAP(() => {
    // fade out the previous image, fade in the new one simultaneously
    gsap.fromTo(
      prevImageRef.current,
      { opacity: 1 },
      { opacity: 0, duration: 0.6, ease: "power2.inOut" },
    );
    gsap.fromTo(
      bannerImageRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => setPrevIndex(activeIndex),
      },
    );
  }, [activeIndex]);

  return (
    <section ref={parentRef} className="h-screen relative">
      {/* previous image fades out */}
      <img
        ref={prevImageRef}
        src={IMAGES[prevIndex].src}
        className="object-cover size-full absolute inset-0 brightness-50"
      />
      {/* new image fades in on top */}
      <img
        ref={bannerImageRef}
        src={IMAGES[activeIndex].src}
        className="object-cover size-full absolute inset-0 brightness-50 opacity-0"
      />

      <div className="absolute top-2/4 -translate-y-2/4 flex flex-col gap-2 px-16">
        <span className="text-[6vw] leading-none font-semibold capitalize">
          {IMAGES[activeIndex].title}
        </span>
        <span className="max-w-md text-balance text-lg">
          {IMAGES[activeIndex].description}
        </span>
      </div>

      <div className="absolute bottom-5 w-full overflow-hidden">
        <div
          ref={wrapperRef}
          className="flex shrink-0 gap-[12svh] will-change-transform"
        >
          {IMAGES.map(({ src }, index: number) => (
            <div
              ref={(el) => {
                boxesContainer.current[index] = el;
              }}
              key={index}
              className="shrink-0 h-[20vh] w-[20vw] relative rounded-lg border-2 border-solid border-transparent"
            >
              <div className="overflow-hidden rounded-lg size-full">
                <img src={src} className="size-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

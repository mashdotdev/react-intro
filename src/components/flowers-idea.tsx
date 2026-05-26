import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  {
    src: "src\\assets\\flowers\\f1.png",
    title: "Home and",
    italicTitle: "atmosphere",
    description:
      "we choose flowers for your home that complement your interior and become a natural part of your daily space",
  },
  {
    src: "src\\assets\\flowers\\f2.png",
    title: "Office and",
    italicTitle: "condition",
    description:
      "Monocultures in the office create a space where it is pleasant and calm to work, and attention to detail is felt in every corner",
  },
  {
    src: "src\\assets\\flowers\\f3.jpg",
    title: "A gift and",
    italicTitle: "a person",
    description:
      "We create bouquets as gifts, taking into account the personality, relationship, and context of the recipient",
  },
  {
    src: "src\\assets\\flowers\\f4.jpg",
    title: "Event and",
    italicTitle: "concept",
    description:
      "We choose flowers for events, supporting the style, idea, and overall mood of the event",
  },
];

export const FlowersIdea = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);

  const parentRef = useRef(null);
  const wrapperRef = useRef(null);
  const boxesRef = useRef<(HTMLDivElement | null)[]>([]);
  const mainImageRef = useRef(null);
  const prevImageRef = useRef(null);
  const paraRef = useRef(null);

  useEffect(() => {
    const boxes = boxesRef.current.filter(Boolean);

    const handleClosestIndex = () => {
      const viewportWidthCenter = window.innerWidth / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      boxes.forEach((box, i) => {
        const rect = box!.getBoundingClientRect();
        const boxWidthCenter = rect.left + rect.width / 2;
        const distance = Math.abs(viewportWidthCenter - boxWidthCenter);

        if (distance < minDistance) {
          closestIndex = i;
          minDistance = distance;
        }
      });

      setActiveIndex(closestIndex);
    };

    handleClosestIndex();

    window.addEventListener("scroll", handleClosestIndex, { passive: true });

    return () => window.removeEventListener("scroll", handleClosestIndex);
  }, []);

  useGSAP(() => {
    const boxWidthInPx = boxesRef.current[0]!.getBoundingClientRect().width;
    const centerX = window.innerWidth * 0.5 - boxWidthInPx * 0.5;

    gsap.set(wrapperRef.current, { x: centerX });

    const boxes = boxesRef.current.filter(Boolean);
    const actualStep =
      boxes[1]!.getBoundingClientRect().left -
      boxes[0]!.getBoundingClientRect().left;
    const lastBoxLeft = boxes[IMAGES.length - 1]!.getBoundingClientRect().left;
    const finalX = centerX - lastBoxLeft + 20;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parentRef.current,
        start: "top top",
        end: `+=${(IMAGES.length - 1) * 800}`,
        scrub: true,
        pin: true,
      },
      defaults: { ease: "none" },
    });

    let timePos = 0;
    let prevX = centerX;

    for (let i = 1; i < IMAGES.length; i++) {
      const isLast = i === IMAGES.length - 1;
      const targetX = isLast ? finalX : centerX - i * actualStep;
      const duration = Math.abs(targetX - prevX) / actualStep;
      tl.to(wrapperRef.current, { x: targetX, duration }, timePos);
      timePos += duration;
      prevX = targetX;
    }

    tl.to(paraRef.current, { yPercent: -100 }, "-=0.5");
  });

  useGSAP(() => {
    gsap.fromTo(
      prevImageRef.current,
      { autoAlpha: 1 },
      { autoAlpha: 0, duration: 1, ease: "power2.inOut" },
    );
    gsap.fromTo(
      mainImageRef.current,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => setPrevIndex(activeIndex),
      },
    );
  }, [activeIndex]);

  return (
    <section ref={parentRef} className="h-screen relative">
      <img
        ref={prevImageRef}
        src={IMAGES[prevIndex].src}
        alt="image"
        fetchPriority="high"
        className="object-cover size-full absolute inset-0 brightness-90"
      />
      <img
        ref={mainImageRef}
        src={IMAGES[activeIndex].src}
        alt="image"
        fetchPriority="high"
        className="object-cover size-full absolute inset-0 brightness-90 opacity-0"
      />

      <div className="absolute inset-0 flex items-center">
        <div ref={wrapperRef} className="flex gap-[100svh] shrink-0">
          {IMAGES.map(({ src, title, italicTitle, description }, i) => (
            <div
              ref={(el) => {
                boxesRef.current[i] = el;
              }}
              className="bg-red-700 min-h-[50vh] w-[30vw] 2xl:w-[20vw] overflow-hidden relative cursor-pointer group hover:bg-black transition-all duration-700"
            >
              <img
                src={src}
                alt=""
                className="object-cover group-hover:blur-sm transition-all duration-700"
                fetchPriority="high"
              />
              <div className="p-4">
                <h2 className="font-sans text-4xl text-white tracking-tight">
                  {title}{" "}
                  <span className="font-parisienne">{italicTitle}</span>{" "}
                </h2>
                <p className="font-sans text-white text-base mt-24">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        ref={paraRef}
        className="absolute right-0 text-5xl max-w-4xl text-white flex flex-col justify-center h-full gap-6 pr-12 top-full"
      >
        <p>Aesthetics in every detail</p>
        <p className="font-parisienne">
          An approach based on attention to detail and context, where there are
          no templates or one-size-fits-all solutions, and each order begins
          with observation, dialogue, and fine-tuning for the specific
          situation{" "}
        </p>

        <p className="mt-24">Silence and gentle attention</p>
        <p className="font-parisienne">
          We value silence, balance, and aesthetics without overload, creating
          flowers that do not seek to attract attention instantly, but gently
          hold it, remaining in space and sensation for a long time
        </p>
      </div>
    </section>
  );
};

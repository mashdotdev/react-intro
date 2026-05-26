import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const AimIdea = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const parentRef = useRef(null);
  const boxesRef = useRef<(HTMLDivElement | null)[]>([]);
  const absoluteBoxesRef = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useRef(null);

  useGSAP(
    () => {
      const boxes = boxesRef.current.filter(Boolean);
      const absoluteBoxes = absoluteBoxesRef.current.filter(Boolean);

      const splitText = SplitText.create(textRef.current, {
        type: "lines",
        autoSplit: true,
      });

      gsap.set(boxes, {
        yPercent: 100,
        zIndex: (i) => boxes.length - i,
      });
      gsap.set(absoluteBoxes, {
        yPercent: 100,
        zIndex: (i) => boxes.length + i + 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: parentRef.current,
          start: "top top",
          end: "500% top",
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: () => {
            let newIndex = 0;
            absoluteBoxes.forEach((box, i) => {
              const yPercent = gsap.getProperty(box, "yPercent") as number;
              if (yPercent <= 50) newIndex = i;
            });
            setActiveIndex(newIndex);
          },
        },
      });

      tl.to(boxes, {
        yPercent: 0,
        duration: 1,
        stagger: 0.2,
      });

      tl.to(boxes, {
        x: (_, el) => {
          const rect = (el as HTMLElement).getBoundingClientRect();
          return window.innerWidth - rect.right;
        },
        duration: 1,
        stagger: 0.2,
      })
        .to(
          parentRef.current,
          {
            backgroundColor: "#e7e4df",
          },
          "<",
        )
        .from(
          splitText.lines,
          {
            yPercent: 150,
          },
          "-=1",
        );

      tl.to(absoluteBoxes, {
        yPercent: 0,
        duration: 1,
        stagger: 1,
      });
    },
    { scope: parentRef },
  );

  return (
    <section
      ref={parentRef}
      className="relative h-screen bg-black flex overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="overflow-hidden pb-[3em] flex-1 flex items-baseline gap-24">
          <h1
            ref={textRef}
            className="text-[8vw] leading-none font-bold text-[#141414]"
          >
            Explore
          </h1>

          <span className="text-2xl font-black text-black">
            {activeIndex + 1}
          </span>
        </div>
      </div>

      {[
        "src\\assets\\eve.png",
        "src\\assets\\eve1.png",
        "src\\assets\\eve2.png",
      ].map((src, i) => (
        <div
          ref={(el) => {
            boxesRef.current[i] = el;
          }}
          key={i}
          className="h-full flex-1"
        >
          <img
            src={src}
            alt={`box ${i}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {[
        "src\\assets\\eve4.png",
        "src\\assets\\b1.jpg",
        "src\\assets\\b2.jpg",
      ].map((src, i) => (
        <div
          ref={(el) => {
            absoluteBoxesRef.current[i] = el;
          }}
          key={i}
          className="h-full w-1/3 absolute top-0 right-0"
        >
          <img
            src={src}
            alt={`box ${i}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </section>
  );
};

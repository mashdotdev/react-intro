import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export const EveIdea = () => {
  const parentRef = useRef(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const images = imagesRef.current.filter(Boolean);

    const tl = gsap.timeline({
      // scrollTrigger: {
      //   trigger: parentRef.current,
      //   start: "top top",
      //   end: "bottom top",
      //   scrub: true,
      //   pin: true,
      // },
    });

    tl.from(images, {
      opacity: 0,
      // rotationY: 180,
      ease: "power3.inOut",
      stagger: {
        each: 0.05,
        from: "center",
      },
    });
  });

  return (
    <section ref={parentRef} className="overflow-hidden relative min-h-screen">
      <span className="absolute top-2/4  -translate-y-2/4  z-999 text-[12vw] w-full text-center text-white uppercase">
        stellar blade
      </span>
      <div className="absolute inset-0 flex h-screen">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            ref={(el) => {
              imagesRef.current[i] = el;
            }}
            key={i}
            className="flex-1 pointer-events-none"
          >
            <img
              src={`src\\assets\\eves\\${i + 1}.png`}
              alt=""
              className="size-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export const MaskedImage = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    if (!textRef.current || !containerRef.current) return;

    gsap.from(textRef.current, {
      scale: 300,
      transformOrigin: "40% center",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "150% top",
        pin: true,
        scrub: 1,
        markers: true,
      },
    });
  });

  return (
    <section ref={containerRef} className="relative overflow-hidden">
      <img
        src="src\assets\eve2.png"
        className="object-cover fixed -z-1 inset-0 size-full overflow-hidden"
      />

      <div className="h-screen w-screen bg-white mix-blend-screen flex items-center justify-center">
        <h1 ref={textRef} className="text-[12vw] font-bold text-black">
          STELLAR BLADE
        </h1>
        <div className=""></div>
      </div>
    </section>
  );
};

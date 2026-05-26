import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import SBSVG from "./sb-svg";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin);

export const TheLineIdea = () => {
  const parentRef = useRef(null);
  const overlayRef = useRef(null);
  const svgPathRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    gsap.set(overlayRef.current, { transformOrigin: "0% 100%" });
    gsap.to(overlayRef.current, {
      yPercent: -100,
      rotation: -30,
      scrollTrigger: {
        trigger: parentRef.current,
        start: "top top",
        end: "bottom top",
        pin: true,
        markers: true,
        scrub: true,
      },
    });

    gsap.from(svgPathRef.current, {
      delay: 0.5,
      morphSVG: "M0,31.8 L330.15,31.8",
      duration: 2,
      ease: "power2.inOut",
    });
  }, []);

  return (
    <section ref={parentRef} className="h-screen relative">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-red-700 mix-blend-overlay flex items-end"
      >
        <SBSVG ref={svgPathRef} width={"100%"} height={"100%"} />
      </div>

      <video
        src="src\\assets\\eve-video.mp4"
        className="object-cover size-full"
        autoPlay
        loop
        muted
      />
    </section>
  );
};

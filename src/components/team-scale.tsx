import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export const TeamScale = () => {
  const parentRef = useRef(null);
  const textRef = useRef(null);
  const peopleRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parentRef.current,
        start: "top top",
        end: "300% top",
        pin: true,
        scrub: 0.5,
        markers: true,
      },
    });

    gsap.set(peopleRef.current, { autoAlpha: 0 });

    tl.to(textRef.current, {
      scale: 300,
      transformOrigin: "51% 230% 0",
    }).to(peopleRef.current, { autoAlpha: 1 }, "-=0.4");
  });

  return (
    <section
      ref={parentRef}
      className="relative bg-black text-white h-screen py-12 overflow-hidden"
    >
      <div
        ref={peopleRef}
        className="absolute inset-0 z-10 flex items-center justify-center bg-white"
      >
        <span className="text-[5vw] text-black">PEOPLE WHO</span>
      </div>

      <p className="text-xl font-medium text-center">Team</p>
      <p className="text-8xl mt-12 font-medium text-center">
        First and foremost, Ario is a
      </p>
      <h1
        ref={textRef}
        className="mt-56 text-[10vw] font-bold relative text-center"
      >
        TEAM
      </h1>
    </section>
  );
};

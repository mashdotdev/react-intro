import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(SplitText, ScrollTrigger);

export const AirIntro = () => {
  const [isAnimating, setIsAnimating] = useState(true);

  const containerRef = useRef(null);
  const preloaderRef = useRef(null);
  const airRef = useRef<(HTMLSpanElement | null)[]>([]);
  const mainTextRef = useRef(null);
  const heroImageRef = useRef(null);

  const lenis = useLenis();

  useEffect(() => {
    if (isAnimating) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [lenis, isAnimating]);

  useGSAP(() => {
    const air = airRef.current.filter(Boolean);

    const mainTextSplit = SplitText.create(mainTextRef.current, {
      type: "chars",
      autoSplit: true,
    });

    // Each character needs a different x offset to start from the left edge of the screen.
    // rect.left tells us how far the character is from the left — negate it to push it off-screen left.
    const offsets = air.map((el) => {
      const rect = el!.getBoundingClientRect();
      return -(rect.left + rect.width);
    });

    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: () => {
        setIsAnimating(false);
        sessionStorage.setItem("isFirstVisit", "true");
      },
    });

    if (sessionStorage.getItem("isFirstVisit")) {
      setIsAnimating(false);
      gsap.set(preloaderRef.current, {
        autoAlpha: 0,
      });
      gsap.from(mainTextSplit.chars, {
        delay: 0.5,
        yPercent: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: "power3.inOut",
      });
      gsap.to(heroImageRef.current, {
        yPercent: 20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      return;
    }

    air.forEach((el, i) => {
      tl.from(el, { x: offsets[i], duration: 0.8, ease: "power3.inOut" }, 0);
    });

    tl.to(
      air[1],
      {
        scale: 300,
        duration: 2,
        ease: "power3.inOut",
      },
      "+=1",
    )
      .set(preloaderRef.current, { autoAlpha: 0 })
      .from(
        mainTextSplit.chars,
        {
          yPercent: -100,
          opacity: 0,
          duration: 1,
          stagger: 0.05,
          ease: "power3.inOut",
        },
        "-=1",
      );

    gsap.to(heroImageRef.current, {
      yPercent: 20,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  });

  return (
    <section className="relative overflow-hidden">
      {/*prelaoder*/}
      <div
        ref={preloaderRef}
        className="fixed inset-0 bg-white text-[12vw] font-bold text-black z-999 mix-blend-screen"
      >
        <span
          ref={(el) => {
            airRef.current[0] = el;
          }}
          className="absolute top-2/4 -translate-y-2/4 left-6"
        >
          A
        </span>
        <span
          ref={(el) => {
            airRef.current[1] = el;
          }}
          className="absolute top-2/4 -translate-y-2/4 left-2/4 -translate-x-2/4"
        >
          I
        </span>
        <span
          ref={(el) => {
            airRef.current[2] = el;
          }}
          className="absolute top-2/4 -translate-y-2/4 right-6"
        >
          R
        </span>
      </div>

      {/*main content*/}
      <div
        ref={containerRef}
        className="h-screen bg-black relative flex items-center justify-center text-9xl"
      >
        <img
          ref={heroImageRef}
          src="src\assets\eve1.png"
          alt=""
          className="size-full absolute  z-1 object-cover brightness-75 scale-110 pointer-events-none"
        />
        <span ref={mainTextRef} className="z-10 tracking-tighter text-white">
          STELLAR BLADE
        </span>
      </div>
    </section>
  );
};

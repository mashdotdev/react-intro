import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLenis } from "lenis/react";

import { useEffect, useRef, useState } from "react";

export const MindIntroPreloader = () => {
  const [isAnimating, setIsAnimating] = useState(true);

  const preloaderRef = useRef(null);
  const backImages = useRef<(HTMLDivElement | null)[]>([]);
  const middleImageRef = useRef(null);

  const lenis = useLenis();

  useEffect(() => {
    if (isAnimating) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [lenis, isAnimating]);

  useGSAP(() => {
    const isFirstVisit = sessionStorage.getItem("isFirstVisit");
    if (isFirstVisit) {
      gsap.set(preloaderRef.current, { autoAlpha: 0 });
      setIsAnimating(false);
      return;
    }

    const images = backImages.current.filter(Boolean);
    if (images.length < 2) return;

    // Let GSAP own all transforms so there's no conflict with Tailwind's translate classes
    gsap.set(images, { xPercent: -50, yPercent: -50 });

    // getBoundingClientRect gives the true rendered position after GSAP's set
    const rect = images[0]!.getBoundingClientRect();
    const currentCenterX = rect.left + rect.width / 2;

    // Target: image[0] at 20% from left, image[1] at 80% from left (20% from right)
    const deltaLeft = window.innerWidth * 0.3 - currentCenterX;
    const deltaRight = window.innerWidth * 0.7 - currentCenterX;

    const tl = gsap.timeline({
      delay: 1.5,
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        sessionStorage.setItem("isFirstVisit", "true");
        setIsAnimating(false);
      },
    });
    tl.to(images[0], { x: deltaLeft, duration: 0.5 }, 0)
      .to(images[1], { x: deltaRight, duration: 0.5 }, 0)
      .to(
        middleImageRef.current,
        {
          height: "100vh",
          width: "100vw",
          duration: 1,
          borderRadius: 0,
        },
        "+=1",
      )
      .set(preloaderRef.current, { autoAlpha: 0 });

    const resize = () => {
      tl.progress(0).invalidate();
    };

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
    };
  });

  return (
    <div
      ref={preloaderRef}
      className="fixed pointer-events-none z-999 inset-0 bg-white text-black"
    >
      <div
        ref={(el) => {
          backImages.current[0] = el;
        }}
        className="h-[55vh] w-[17vw] absolute top-1/2 left-1/2 rounded-3xl overflow-hidden"
      >
        <img
          src="src\assets\eve1.png"
          alt=""
          className="size-full object-cover"
        />
      </div>

      <div
        ref={(el) => {
          backImages.current[1] = el;
        }}
        className="h-[55vh] w-[17vw] absolute top-1/2 left-1/2 rounded-3xl overflow-hidden"
      >
        <img
          src="src\assets\eve2.png"
          alt=""
          className="size-full object-cover"
        />
      </div>

      <div
        ref={middleImageRef}
        className="h-[55vh] w-[17vw] absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 rounded-3xl overflow-hidden"
      >
        <img
          src="src\assets\eve.png"
          alt=""
          className="size-full object-cover brightness-50"
        />
      </div>
    </div>
  );
};

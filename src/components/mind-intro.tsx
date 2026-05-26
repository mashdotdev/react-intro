import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export const MindoIntro = () => {
  const textRef = useRef(null);
  const paragraphRef = useRef(null);

  const isFirstVisit = sessionStorage.getItem("isFirstVisit");

  useGSAP(() => {
    const splitHeading = SplitText.create(textRef.current, {
      type: "chars",
      autoSplit: true,
    });

    const splitPara = SplitText.create(paragraphRef.current, {
      type: "lines",
      autoSplit: true,
    });

    const tl = gsap.timeline({ delay: isFirstVisit ? 0.3 : 4 });

    tl.from(
      splitHeading.chars,
      {
        opacity: 0,
        yPercent: -100,
        stagger: 0.05,
        ease: "power3.inOut",
      },
      0,
    ).from(
      splitPara.lines,
      {
        opacity: 0,
        yPercent: -100,
        stagger: 0.05,
        ease: "power3.inOut",
      },
      0,
    );
  });

  return (
    <section className="relative">
      {/*main content*/}
      <div className=" bg-white text-black">
        <div className="h-screen relative overflow-hidden">
          <div className="flex items-center justify-between w-full overflow-hidden z-10 absolute top-2/4 -translate-y-2/4 px-8">
            <h1
              ref={textRef}
              className="text-white text-[12vw] leading-none font-bold"
            >
              EVE
            </h1>

            <p
              ref={paragraphRef}
              className="text-[2.2vw] 2xl:text-[1.2vw] leading-none max-w-xs text-white text-center"
            >
              knowing the enemy is often the first step in defeating it
            </p>
          </div>

          <img
            src="src\assets\eve.png"
            alt=""
            className="size-full object-cover brightness-50"
          />
        </div>
      </div>
    </section>
  );
};

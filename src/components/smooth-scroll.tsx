import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ReactLenis, { type LenisRef } from "lenis/react";
import { useRef } from "react";

export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  const lenisRef = useRef<LenisRef | null>(null);

  useGSAP(() => {
    function update(time: number) {
      lenisRef?.current?.lenis?.raf(time * 500);
    }

    gsap.ticker.add(update);
  });

  return (
    <ReactLenis ref={lenisRef} root options={{ autoRaf: false }}>
      {children}
    </ReactLenis>
  );
};

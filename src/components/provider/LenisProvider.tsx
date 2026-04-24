"use client";
import { PropsWithChildren } from "react";
import { ReactLenis } from "lenis/react";

const LenisProvider = ({ children }: PropsWithChildren) => {
  return (
    <ReactLenis
      options={{
        duration: 0.8,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        lerp: 0.08,
        wheelMultiplier: 0.9,
      }}
      root={true}
    >
      {children}
    </ReactLenis>
  );
};

export default LenisProvider;

"use client";

import { useEffect, useRef } from "react";

interface LottieAnimationProps {
  className?: string;
}

interface LottieLoad {
  loadAnimation: (options: {
    container: HTMLElement;
    renderer: "svg";
    loop: boolean;
    autoplay: boolean;
    path: string;
  }) => void;
}

declare global {
  interface Window {
    lottie?: LottieLoad;
  }
}

export function LottieAnimation({ className }: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.7.13/lottie.min.js";
    script.async = true;

    script.onload = () => {
      if (window.lottie) {
        window.lottie.loadAnimation({
          container: containerRef.current!,
          renderer: "svg",
          loop: true,
          autoplay: true,
          path: "/lottiefiles/Courier Delivery.lottie",
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
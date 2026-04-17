"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { drawImageCover } from "@/lib/canvas";

export function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);

  const frameCount = 120;
  const images = useImagePreloader("fenetre", frameCount);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    if (canvasRef.current) {
      setContext(canvasRef.current.getContext("2d"));
    }
  }, []);

  const renderFrame = (index: number) => {
    if (images.length > 0 && images[index] && context && canvasRef.current) {
      const canvas = canvasRef.current;
      drawImageCover(context, images[index], canvas.width, canvas.height);
    }
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(latest * (frameCount - 1))
    );
    // Request animation frame for smooth drawing
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  // Calculate dimensions and initial draw on mount & resize
  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current && containerRef.current) {
        // Set canvas physical pixels
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
        // Force redraw current frame on resize
        const currentProgress = scrollYProgress.get();
        const frameIndex = Math.min(
          frameCount - 1,
          Math.floor(currentProgress * (frameCount - 1))
        );
        renderFrame(frameIndex);
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    if (images.length > 0) {
      images[0].onload = resizeCanvas;
    }

    return () => window.removeEventListener("resize", resizeCanvas);
  }, [images, context]); // Re-run when images load to trigger first visual frame

  return (
    <div ref={containerRef} className="h-[400vh] relative bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
          <motion.h1 
            style={{ opacity: textOpacity }}
            className="text-7xl md:text-9xl font-bold tracking-[0.2em] uppercase text-white drop-shadow-2xl"
          >
            SN Voyage
          </motion.h1>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
          <Link href="?booking=true" scroll={false} className="inline-block px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300">
            Réserver un vol
          </Link>
        </div>

      </div>
    </div>
  );
}

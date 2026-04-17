"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { drawImageCover } from "@/lib/canvas";

export function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);

  const frameCount = 120;
  const images = useImagePreloader("avion", frameCount);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Block 1: 0.1 - 0.3
  const block1Opacity = useTransform(scrollYProgress, [0.05, 0.15, 0.25, 0.35], [0, 1, 1, 0]);
  const block1Y = useTransform(scrollYProgress, [0.05, 0.35], [50, -50]);

  // Block 2: 0.4 - 0.6
  const block2Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.55, 0.65], [0, 1, 1, 0]);
  const block2Y = useTransform(scrollYProgress, [0.35, 0.65], [50, -50]);

  // Block 3: 0.7 - 0.9
  const block3Opacity = useTransform(scrollYProgress, [0.65, 0.75, 0.85, 0.95], [0, 1, 1, 0]);
  const block3Y = useTransform(scrollYProgress, [0.65, 0.95], [50, -50]);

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
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current && containerRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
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
  }, [images, context]);

  return (
    <div id="fleet" ref={containerRef} className="h-[500vh] relative bg-background">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />

        {/* Block 1 */}
        <motion.div 
          style={{ opacity: block1Opacity, y: block1Y }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        >
          <h2 className="text-6xl md:text-8xl font-thin tracking-widest uppercase text-white drop-shadow-xl text-center">
            Volez dans le <br/> <span className="font-bold">Luxe</span>
          </h2>
        </motion.div>

        {/* Block 2 */}
        <motion.div 
          style={{ opacity: block2Opacity, y: block2Y }}
          className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none z-10 text-right bg-black/40 backdrop-blur-sm p-8 rounded-xl border border-white/10"
        >
          <h3 className="text-3xl font-bold tracking-[0.2em] text-white mb-6 uppercase">Gulfstream G650</h3>
          <ul className="space-y-4 text-muted text-lg tracking-wide">
            <li className="flex justify-between gap-12"><span>Autonomie :</span> <span className="text-white">7 000 NM</span></li>
            <li className="flex justify-between gap-12"><span>Vitesse :</span> <span className="text-white">Mach 0.925</span></li>
            <li className="flex justify-between gap-12"><span>Passagers :</span> <span className="text-white">Jusqu'à 19</span></li>
          </ul>
        </motion.div>

        {/* Block 3 */}
        <motion.div 
          style={{ opacity: block3Opacity, y: block3Y }}
          className="absolute left-10 md:left-20 bottom-20 pointer-events-none z-10"
        >
          <div className="border-l border-accent/50 pl-6 cursor-crosshair">
            <h4 className="text-xl font-bold tracking-widest text-white uppercase mb-2">Avion très long-courrier</h4>
            <p className="text-muted max-w-sm">Conçu méticuleusement pour des opérations mondiales, offrant un niveau de performance et de confort inégalé vers de nouvelles frontières.</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

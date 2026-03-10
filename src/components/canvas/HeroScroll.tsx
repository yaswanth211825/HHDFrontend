"use client";
import { useRef, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

const TOTAL_FRAMES = 120;

export const HeroScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // It looks for images in /public/sequence-1/001.webp etc.
  const { images, loadingProgress } = useImagePreloader("/sequence-1", TOTAL_FRAMES);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll 0-1 to frame index 0-119
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  useEffect(() => {
    let frameId: number;
    const render = () => {
      const ctx = canvasRef.current?.getContext("2d");
      if (ctx && images.length > 0) {
        const currentFrame = Math.floor(frameIndex.get());
        const img = images[currentFrame];
        
        const canvas = canvasRef.current!;
        if (img && img.complete && img.naturalHeight !== 0) {
          // Draw image covering the canvas (Aspect Ratio logic)
          const hRatio = canvas.width / img.width;
          const vRatio = canvas.height / img.height;
          const ratio = Math.max(hRatio, vRatio);
          const centerShiftX = (canvas.width - img.width * ratio) / 2;
          const centerShiftY = (canvas.height - img.height * ratio) / 2;
          
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, img.width, img.height, centerShiftX, centerShiftY, img.width * ratio, img.height * ratio);
        } else {
          // Fallback if image fails or isn't placed yet.
          ctx.fillStyle = "#050505";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {loadingProgress < 100 ? (
          <div className="flex h-full items-center justify-center text-white font-light tracking-widest uppercase text-sm">
            Loading Cinematic Experience {loadingProgress}%
          </div>
        ) : (
          <>
            <canvas
              ref={canvasRef}
              width={1920}
              height={1080}
              className="h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <motion.h1 
                style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
                className="text-6xl md:text-8xl font-bold tracking-tighter text-white"
              >
                BESPOKE <br /> ARCHITECTURE
              </motion.h1>
              <motion.p 
                style={{ opacity: useTransform(scrollYProgress, [0.05, 0.25], [0, 1]) }}
                className="mt-8 max-w-xl text-lg text-neutral-400 font-light leading-relaxed tracking-wide"
              >
                We blend visionary design with seamless execution, 
                crafting luxury residences for the global citizen.
              </motion.p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

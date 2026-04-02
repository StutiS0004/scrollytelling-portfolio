"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import Overlay from "./Overlay";

// Using 120 frames from frame_000 to frame_119
const FRAME_COUNT = 120;
const currentFrame = (index: number) => {
  const paddedIndex = index.toString().padStart(3, '0');
  return `/sequence/frame_${paddedIndex}_delay-0.066s.png`;
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Load images ahead of time
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    // Simple preloader
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    if (images.length === 0) return;

    const drawImage = (frameIndex: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const img = images[frameIndex];
      
      if (canvas && ctx && img && img.complete) {
         // object-fit: cover mapping onto canvas
         const canvasRatio = canvas.width / canvas.height;
         const imgRatio = img.width / img.height;
         
         let drawWidth = canvas.width;
         let drawHeight = canvas.height;
         let offsetX = 0;
         let offsetY = 0;
         
         if (imgRatio > canvasRatio) {
            drawHeight = canvas.height;
            drawWidth = img.width * (canvas.height / img.height);
            offsetX = (canvas.width - drawWidth) / 2;
         } else {
            drawWidth = canvas.width;
            drawHeight = img.height * (canvas.width / img.width);
            offsetY = (canvas.height - drawHeight) / 2;
         }
         
         ctx.clearRect(0, 0, canvas.width, canvas.height);
         ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(latest * FRAME_COUNT))
      );
      requestAnimationFrame(() => drawImage(frameIndex));
    });

    // Initial draw
    drawImage(0);

    return () => unsubscribe();
  }, [images, scrollYProgress]);

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
         canvasRef.current.width = window.innerWidth;
         canvasRef.current.height = window.innerHeight;
         // Force redraw of current frame
         scrollYProgress.set(scrollYProgress.get());
      }
    };
    
    handleResize(); // Setup canvas dimensions immediately
    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);
  }, [scrollYProgress]);

  return (
    <div id="home" ref={containerRef} className="relative h-[500vh] w-full bg-black">
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-black">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          style={{ filter: 'contrast(1.1) brightness(0.9)' }}
        />
        {/* Pass down motion value to power the overlay text parallax */}
        <Overlay scrollYProgress={scrollYProgress} />
        
        {/* Loading overlay */}
        {images.length < FRAME_COUNT && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-50 text-white font-mono text-sm tracking-widest">
            LOADING SEQUENCE {images.filter(i => i.complete).length} / {FRAME_COUNT}
          </div>
        )}
      </div>
    </div>
  );
}

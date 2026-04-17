"use client";

import { useState, useEffect } from "react";

export function useImagePreloader(sequencePath: string, frameCount: number, format: 'jpg' | 'jpeg' | 'png' = 'jpg'): HTMLImageElement[] {
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    let isCancelled = false;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/${sequencePath}/ezgif-frame-${paddedIndex}.${format}`;
      loadedImages.push(img);
    }

    if (!isCancelled) {
      setImages(loadedImages);
    }

    return () => {
      isCancelled = true;
    };
  }, [sequencePath, frameCount, format]);

  return images;
}

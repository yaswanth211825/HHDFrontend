import { useState, useEffect } from 'react';

export const useImagePreloader = (path: string, totalFrames: number) => {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const handleLoad = () => {
      loadedCount++;
      setLoadingProgress(Math.floor((loadedCount / totalFrames) * 100));
      if (loadedCount === totalFrames) {
        setImages(loadedImages);
      }
    };

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      // Assumes images are named 001.webp, 002.webp...
      const frameIndex = i.toString().padStart(3, '0');
      img.src = `${path}/${frameIndex}.webp`;
      img.onload = handleLoad;
      // Also handle error so we don't get stuck loading forever if an image is missing
      img.onerror = () => {
        console.warn(`Missing frame: ${frameIndex}.webp`);
        handleLoad();
      };
      loadedImages[i - 1] = img;
    }
  }, [path, totalFrames]);

  return { images, loadingProgress };
};

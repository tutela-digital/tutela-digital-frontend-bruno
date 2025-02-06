import { useState, useEffect, RefObject } from 'react';

export const useScrollDetection = (
  containerRef: RefObject<HTMLDivElement>,
  threshold: number = 90
) => {
  const [isFullyScrolled, setIsFullyScrolled] = useState(false);

  useEffect(() => {
    const container = containerRef.current?.querySelector(
      '.react-pdf__Document'
    );
    if (!container) return;

    const handleScroll = (event: Event) => {
      const element = event.target as HTMLDivElement;
      const scrollPosition = element.scrollTop + element.clientHeight;
      const scrollHeight = element.scrollHeight;
      const scrollPercentage = (scrollPosition / scrollHeight) * 100;

      if (scrollPercentage >= threshold) {
        setIsFullyScrolled(true);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [containerRef, threshold]);

  return isFullyScrolled;
};

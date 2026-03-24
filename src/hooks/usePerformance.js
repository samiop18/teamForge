import { useState, useEffect } from 'react';

/**
 * Hook to detect if the device is likely "low-end" or if reduced motion is preferred.
 * Returns an object with performance-related flags.
 */
export function usePerformance() {
  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    const checkPerformance = () => {
      // 1. Check for small screens (mobile)
      const isMobile = window.innerWidth < 768;

      // 2. Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 3. Check for low-end hardware clues (if available)
      const lowMemory = navigator.deviceMemory && navigator.deviceMemory < 4;
      const lowCPU = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;

      setIsLowPower(isMobile || prefersReducedMotion || lowMemory || lowCPU);
    };

    checkPerformance();
    window.addEventListener('resize', checkPerformance);
    
    return () => window.removeEventListener('resize', checkPerformance);
  }, []);

  return {
    isLowPower,
    // Add more granular checks if needed
    reduceAnimations: isLowPower,
    simplifyStyles: isLowPower,
  };
}

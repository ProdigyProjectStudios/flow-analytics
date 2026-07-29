
import { useEffect, useCallback, useRef } from 'react';

export const usePerformanceMonitor = (componentName: string) => {
  const renderCountRef = useRef(0);
  const startTimeRef = useRef(0);

  useEffect(() => {
    startTimeRef.current = performance.now();
    renderCountRef.current++;
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTimeRef.current;
      
      if (renderTime > 16.67) { // >60fps threshold
        console.warn(`[Performance] ${componentName} render #${renderCountRef.current} took ${renderTime.toFixed(2)}ms`);
      }
    };
  });

  const measureFunction = useCallback((fn: Function, functionName: string) => {
    return (...args: any[]) => {
      const start = performance.now();
      const result = fn(...args);
      const end = performance.now();
      
      if (end - start > 16.67) {
        console.warn(`[Performance] ${componentName}.${functionName} took ${(end - start).toFixed(2)}ms`);
      }
      
      return result;
    };
  }, [componentName]);

  const measureAsync = useCallback(async (fn: Function, functionName: string, ...args: any[]) => {
    const start = performance.now();
    const result = await fn(...args);
    const end = performance.now();
    
    if (end - start > 100) {
      console.warn(`[Performance] ${componentName}.${functionName} (async) took ${(end - start).toFixed(2)}ms`);
    }
    
    return result;
  }, [componentName]);

  return { measureFunction, measureAsync };
};

export const useScrollOptimization = () => {
  const throttleRef = useRef<number>();

  const throttledScroll = useCallback((callback: () => void, delay = 16) => {
    if (throttleRef.current) {
      cancelAnimationFrame(throttleRef.current);
    }
    
    throttleRef.current = requestAnimationFrame(() => {
      callback();
      throttleRef.current = undefined;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (throttleRef.current) {
        cancelAnimationFrame(throttleRef.current);
      }
    };
  }, []);

  return { throttledScroll };
};

export const useImageOptimization = () => {
  const loadImage = useCallback((src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  return { loadImage };
};

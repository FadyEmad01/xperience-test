'use client';
import { cn } from '@/lib/utils';
import { useMotionValue, animate, motion } from 'motion/react';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import useMeasure from 'react-use-measure';

export type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  direction?: 'horizontal' | 'vertical';
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  speed = 100,
  speedOnHover,
  direction = 'horizontal',
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const [currentSpeed, setCurrentSpeed] = useState(speed);
  const [ref, { width, height }] = useMeasure();
  const translation = useMotionValue(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [key, setKey] = useState(0);
  const controlsRef = useRef<any>(null);
  const isVisibleRef = useRef(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTranslationRef = useRef(0);

  // Pause animation when not visible
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (!entry.isIntersecting && controlsRef.current) {
          // Pause animation when not visible
          controlsRef.current.pause();
        } else if (entry.isIntersecting && controlsRef.current) {
          // Resume animation when visible
          controlsRef.current.play();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Store last translation value to avoid calling get() during render
  useEffect(() => {
    const unsubscribe = translation.on("change", (v) => {
      lastTranslationRef.current = v;
    });
    return unsubscribe;
  }, [translation]);

  useEffect(() => {
    const size = direction === 'horizontal' ? width : height;
    if (!size) return;

    const contentSize = size + gap;
    const from = reverse ? -contentSize / 2 : 0;
    const to = reverse ? 0 : -contentSize / 2;
    const distanceToTravel = Math.abs(to - from);
    const duration = distanceToTravel / currentSpeed;

    if (isTransitioning) {
      const remainingDistance = Math.abs(lastTranslationRef.current - to);
      const transitionDuration = remainingDistance / currentSpeed;

      controlsRef.current = animate(translation, [lastTranslationRef.current, to], {
        ease: 'linear',
        duration: transitionDuration,
        onComplete: () => {
          setIsTransitioning(false);
          setKey((prevKey) => prevKey + 1);
        },
      });
    } else {
      controlsRef.current = animate(translation, [from, to], {
        ease: 'linear',
        duration: duration,
        repeat: Infinity,
        repeatType: 'loop',
        repeatDelay: 0,
        onRepeat: () => {
          translation.set(from);
        },
      });
    }

    return () => {
      controlsRef.current?.stop();
    };
  }, [
    key,
    translation,
    currentSpeed,
    width,
    height,
    gap,
    isTransitioning,
    direction,
    reverse,
  ]);

  const handleHoverStart = useCallback(() => {
    if (!speedOnHover) return;
    setIsTransitioning(true);
    setCurrentSpeed(speedOnHover);
  }, [speedOnHover, speed]);

  const handleHoverEnd = useCallback(() => {
    if (!speedOnHover) return;
    setIsTransitioning(true);
    setCurrentSpeed(speed);
  }, [speedOnHover, speed]);

  const hoverProps = speedOnHover
    ? {
        onHoverStart: handleHoverStart,
        onHoverEnd: handleHoverEnd,
      }
    : {};

  // Memoize children to prevent re-renders
  const duplicatedChildren = useMemo(() => (
    <>
      {children}
      {children}
    </>
  ), [children]);

  return (
    <div className={cn('overflow-hidden relative', className)} ref={containerRef}>
      <motion.div
        className='flex w-max'
        style={{
          ...(direction === 'horizontal'
            ? { x: translation }
            : { y: translation }),
          gap: `${gap}px`,
          flexDirection: direction === 'horizontal' ? 'row' : 'column',
        }}
        ref={ref}
        {...hoverProps}
      >
        {duplicatedChildren}
      </motion.div>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  );
}

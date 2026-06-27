"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useHydratedReducedMotion } from "@/hooks/use-hydrated-reduced-motion";

import { useInView } from "@/hooks/use-in-view";

export type UseAutoplayOptions = {
  /** Total number of steps (0-indexed: 0 … stepCount - 1) */
  stepCount: number;
  /** Milliseconds between automatic step advances */
  interval?: number;
  /** Loop back to step 0 after the last step */
  loop?: boolean;
  /** Start playing automatically */
  autoplay?: boolean;
  /** Initial step index */
  initialStep?: number;
  /** Pause autoplay while the demo container is hovered */
  pauseOnHover?: boolean;
  /** Pause when the demo scrolls off-screen */
  pauseWhenOffScreen?: boolean;
  /** Restart from step 0 when the demo scrolls into view */
  restartOnEnter?: boolean;
  /** Optional external container ref; one is created automatically if omitted */
  containerRef?: RefObject<HTMLDivElement>;
};

export type UseAutoplayReturn = {
  step: number;
  isPlaying: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  progress: number;
  goToStep: (step: number) => void;
  setProgress: (progress: number) => void;
  next: () => void;
  prev: () => void;
  restart: () => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  containerRef: RefObject<HTMLDivElement>;
};

export function useAutoplay({
  stepCount,
  interval = 2800,
  loop = true,
  autoplay = true,
  initialStep = 0,
  pauseOnHover = true,
  pauseWhenOffScreen = true,
  restartOnEnter = true,
  containerRef: externalContainerRef,
}: UseAutoplayOptions): UseAutoplayReturn {
  const reducedMotion = useHydratedReducedMotion();
  const internalContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = externalContainerRef ?? internalContainerRef;
  const isInView = useInView(containerRef, {
    rootMargin: "80px",
    threshold: 0.15,
  });
  const wasInViewRef = useRef(isInView);
  const finalStep = Math.max(0, stepCount - 1);
  const safeInitial = reducedMotion
    ? finalStep
    : Math.min(Math.max(initialStep, 0), finalStep);

  const [step, setStepState] = useState(safeInitial);
  const [isPlaying, setIsPlaying] = useState(autoplay && !reducedMotion);
  const [isHovered, setIsHovered] = useState(false);

  const isPaused =
    (pauseOnHover && isHovered) || (pauseWhenOffScreen && !isInView);

  const clampStep = useCallback(
    (value: number) => Math.min(Math.max(value, 0), finalStep),
    [finalStep]
  );

  const goToStep = useCallback(
    (value: number) => {
      setStepState(clampStep(value));
    },
    [clampStep]
  );

  const next = useCallback(() => {
    setStepState((current) => {
      if (current >= finalStep) {
        return loop ? 0 : current;
      }
      return current + 1;
    });
  }, [finalStep, loop]);

  const prev = useCallback(() => {
    setStepState((current) => {
      if (current <= 0) {
        return loop ? finalStep : current;
      }
      return current - 1;
    });
  }, [finalStep, loop]);

  const restart = useCallback(() => {
    setStepState(0);
    if (!reducedMotion) {
      setIsPlaying(true);
    }
  }, [reducedMotion]);

  const play = useCallback(() => {
    if (!reducedMotion) {
      setIsPlaying(true);
    }
  }, [reducedMotion]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (reducedMotion) return;
    setIsPlaying((playing) => !playing);
  }, [reducedMotion]);

  const onMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const onMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const progress = useMemo(() => {
    if (finalStep === 0) return 1;
    return step / finalStep;
  }, [step, finalStep]);

  const setProgress = useCallback(
    (value: number) => {
      const normalized = Math.min(Math.max(value, 0), 1);
      if (finalStep === 0) {
        goToStep(0);
        return;
      }
      goToStep(Math.round(normalized * finalStep));
    },
    [finalStep, goToStep]
  );

  useEffect(() => {
    if (reducedMotion || !restartOnEnter) {
      wasInViewRef.current = isInView;
      return;
    }

    if (isInView && !wasInViewRef.current) {
      restart();
    }

    wasInViewRef.current = isInView;
  }, [isInView, reducedMotion, restart, restartOnEnter]);

  useEffect(() => {
    if (reducedMotion || !isPlaying || isPaused || stepCount <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setStepState((current) => {
        if (current >= finalStep) {
          return loop ? 0 : current;
        }
        return current + 1;
      });
    }, interval);

    return () => window.clearInterval(timer);
  }, [
    reducedMotion,
    isPlaying,
    isPaused,
    stepCount,
    interval,
    loop,
    finalStep,
  ]);

  return {
    step,
    isPlaying,
    isPaused,
    reducedMotion,
    progress,
    goToStep,
    setProgress,
    next,
    prev,
    restart,
    play,
    pause,
    toggle,
    onMouseEnter,
    onMouseLeave,
    containerRef,
  };
}

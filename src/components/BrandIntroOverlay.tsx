'use client';

/**
 * Gopal Sewing Machines — Brand Introduction Overlay
 *
 * Displays the original centered GSM logo with a smooth fade-in, brief hold,
 * and subtle fade-out before revealing the homepage underneath.
 *
 * Total runtime: 2.6 seconds (within the 2–3s window).
 * Respects `prefers-reduced-motion` and supports Escape key dismissal.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const INTRO_TIMINGS = {
  fadeInMs: 800,
  fadeOutStartMs: 2050,
  fadeOutMs: 550,
  completeAtMs: 2600,
  reducedHoldMs: 900,
} as const;

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BrandIntroOverlayProps {
  visible: boolean;
  onClose: () => void;
  /** Increment to cleanly replay the intro from the beginning */
  replayKey?: number;
}

export function BrandIntroOverlay({
  visible,
  onClose,
  replayKey = 0,
}: BrandIntroOverlayProps) {
  if (!visible) return null;

  return <IntroStage key={replayKey} onClose={onClose} />;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function IntroStage({ onClose }: { onClose: () => void }) {
  const hookReducedMotion = useReducedMotion();
  const prefersReducedMotion = hookReducedMotion ?? getInitialReducedMotion();

  const [exiting, setExiting] = useState(false);
  const timersRef = useRef<number[]>([]);
  const finishedRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    onCloseRef.current();
  }, [clearTimers]);

  const handleDismiss = useCallback(() => {
    if (finishedRef.current) return;
    clearTimers();

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    setExiting(true);
    const id = window.setTimeout(finishIntro, 280);
    timersRef.current.push(id);
  }, [clearTimers, finishIntro, prefersReducedMotion]);

  // Lock body scroll while the overlay is fully opaque; release as it fades out
  useEffect(() => {
    if (exiting) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [exiting]);

  // Allow keyboard Escape dismissal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDismiss]);

  // Run the intro timeline once per mount
  useEffect(() => {
    finishedRef.current = false;
    clearTimers();

    if (prefersReducedMotion) {
      const doneId = window.setTimeout(finishIntro, INTRO_TIMINGS.reducedHoldMs);
      timersRef.current.push(doneId);
      return clearTimers;
    }

    const fadeOutId = window.setTimeout(() => {
      setExiting(true);
    }, INTRO_TIMINGS.fadeOutStartMs);

    const completeId = window.setTimeout(finishIntro, INTRO_TIMINGS.completeAtMs);

    timersRef.current.push(fadeOutId, completeId);
    return clearTimers;
  }, [clearTimers, finishIntro, prefersReducedMotion]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Gopal Sewing Machines"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: INTRO_TIMINGS.fadeOutMs / 1000, ease: SMOOTH_EASE }
      }
      className={`fixed inset-0 z-50 flex items-center justify-center bg-surface px-6 sm:px-10 select-none ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: INTRO_TIMINGS.fadeInMs / 1000, ease: SMOOTH_EASE }
        }
        className="flex w-full items-center justify-center"
      >
        <SafeImage
          src={IMAGES.logo}
          alt="Gopal Sewing Machines — Since 1989"
          variant="logo"
          className="block h-auto w-auto max-w-[min(80vw,420px)] max-h-[50svh] object-contain"
        />
      </motion.div>
    </motion.div>
  );
}

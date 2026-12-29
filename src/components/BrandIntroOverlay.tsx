'use client';

/**
 * Gopal Sewing Machines — Cinematic Brand Introduction Component
 * Concept: "Every Stitch Tells a Story — Since 1989"
 *
 * Built with Framer Motion and structured into 6 explicit commercial scenes
 * for seamless portability to Next.js (App Router `'use client'`).
 *
 * Total runtime: ~5.65 seconds (within the 4–6s luxury brand window).
 * Respects `prefers-reduced-motion` and supports immediate Skip / Escape.
 */

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES } from '../data/catalog';
import { SafeImage } from './SafeImage';

export type IntroScene =
  | 'opening'
  | 'stitching'
  | 'magic-reveal'
  | 'brand-reveal'
  | 'brand-message'
  | 'transition';

/** Explicit millisecond timeline markers for all 6 cinematic scenes */
export const SCENE_TIMINGS = {
  openingStart: 0,
  stitchingStart: 850,
  magicRevealStart: 2500,
  brandRevealStart: 3150,
  brandMessageStart: 3950,
  transitionStart: 4950,
  completeAt: 5650,
  reducedHoldMs: 1100,
  reducedFadeMs: 500,
} as const;

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const MACRO_FABRIC_SRC = '/src/assets/images/macro_white_fabric_studio_1798507797189.jpg';

const STITCH_COUNT = 7;
const STITCH_STRIDE_PX = 28;
const STITCH_DASH_LEN = 19;

interface BrandIntroOverlayProps {
  visible: boolean;
  onClose: () => void;
  /** Increment to cleanly replay the full 6-scene timeline from Scene 1 */
  replayKey?: number;
}

export function BrandIntroOverlay({
  visible,
  onClose,
  replayKey = 0,
}: BrandIntroOverlayProps) {
  if (!visible) return null;

  return (
    <CinematicIntroStage
      key={replayKey}
      onClose={onClose}
    />
  );
}

function CinematicIntroStage({ onClose }: { onClose: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState<IntroScene>(() =>
    prefersReducedMotion ? 'brand-reveal' : 'opening'
  );
  const [exiting, setExiting] = useState(false);
  const [fabricFailed, setFabricFailed] = useState(false);

  // Lock body scroll while cinematic intro is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Keyboard Escape skip support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Master 6-scene choreography scheduler
  useEffect(() => {
    const timers: number[] = [];

    if (prefersReducedMotion) {
      setScene('brand-message');
      timers.push(
        window.setTimeout(() => {
          setScene('transition');
          setExiting(true);
        }, SCENE_TIMINGS.reducedHoldMs)
      );
      timers.push(
        window.setTimeout(() => {
          onClose();
        }, SCENE_TIMINGS.reducedHoldMs + SCENE_TIMINGS.reducedFadeMs)
      );
      return () => timers.forEach((id) => window.clearTimeout(id));
    }

    timers.push(
      window.setTimeout(() => setScene('stitching'), SCENE_TIMINGS.stitchingStart)
    );
    timers.push(
      window.setTimeout(() => setScene('magic-reveal'), SCENE_TIMINGS.magicRevealStart)
    );
    timers.push(
      window.setTimeout(() => setScene('brand-reveal'), SCENE_TIMINGS.brandRevealStart)
    );
    timers.push(
      window.setTimeout(() => setScene('brand-message'), SCENE_TIMINGS.brandMessageStart)
    );
    timers.push(
      window.setTimeout(() => {
        setScene('transition');
        setExiting(true);
      }, SCENE_TIMINGS.transitionStart)
    );
    timers.push(
      window.setTimeout(() => {
        onClose();
      }, SCENE_TIMINGS.completeAt)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [onClose, prefersReducedMotion]);

  const handleSkip = () => {
    setScene('transition');
    setExiting(true);
    window.setTimeout(() => {
      onClose();
    }, 320);
  };

  const isMacroVisible = scene === 'opening' || scene === 'stitching';
  const showConnectingThread =
    scene === 'magic-reveal' ||
    scene === 'brand-reveal' ||
    scene === 'brand-message' ||
    scene === 'transition';
  const showBrandLogo =
    scene === 'brand-reveal' || scene === 'brand-message' || scene === 'transition';
  const showBrandMessage = scene === 'brand-message' || scene === 'transition';

  // Feed-dog left shift per stitch (creates authentic cloth travel illusion)
  const fabricAdvanceKeyframes = Array.from({ length: STITCH_COUNT + 1 }, (_, i) =>
    -i * STITCH_STRIDE_PX
  );

  // Asymmetric needle plunge curve (snappy strike down, smooth lift up)
  const needleYKeyframes = [
    0,
    ...Array.from({ length: STITCH_COUNT }, () => [32, 34, 0, -3]).flat(),
    0,
  ];
  const shadowScaleKeyframes = [
    0.72,
    ...Array.from({ length: STITCH_COUNT }, () => [1.0, 1.0, 0.72, 0.68]).flat(),
    0.72,
  ];
  const dimpleOpacityKeyframes = [
    0,
    ...Array.from({ length: STITCH_COUNT }, () => [0.55, 0.45, 0, 0]).flat(),
    0,
  ];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Gopal Sewing Machines Brand Introduction"
      data-scene={scene}
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: exiting ? 0.65 : 0.25, ease: LUXURY_EASE }}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-surface select-none ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top-Right Minimal Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-5 right-5 z-40 rounded-sm border border-outline-strong/80 bg-surface/90 px-4 py-2 font-body text-label-sm font-bold uppercase tracking-[0.14em] text-on-surface-muted backdrop-blur-sm transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer whitespace-nowrap"
      >
        Skip Intro
      </button>

      {/* ============================================================
          SCENES 1 & 2: MACRO TEXTILE OPENING & THE ART OF STITCHING
          ============================================================ */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1, scale: 1.24 }}
          animate={
            isMacroVisible
              ? {
                  opacity: 1,
                  scale: scene === 'stitching' ? 1.12 : 1.18,
                  y: scene === 'stitching' ? -6 : 0,
                }
              : {
                  opacity: 0,
                  scale: 0.94,
                  y: -18,
                }
          }
          transition={{
            opacity: { duration: 0.72, ease: LUXURY_EASE },
            scale: {
              duration: isMacroVisible ? 1.65 : 0.95,
              ease: LUXURY_EASE,
            },
            y: { duration: 0.95, ease: LUXURY_EASE },
          }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {/* Real Macro White Egyptian Cotton Fabric Layer */}
          <div className="relative h-full w-full overflow-hidden bg-[#F7F6F3]">
            {!fabricFailed && (
              <motion.img
                src={MACRO_FABRIC_SRC}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setFabricFailed(true)}
                initial={{ x: 0 }}
                animate={
                  scene === 'stitching'
                    ? { x: fabricAdvanceKeyframes.map((v) => v * 0.48) }
                    : { x: 0 }
                }
                transition={
                  scene === 'stitching'
                    ? { duration: 1.62, ease: 'easeInOut' }
                    : { duration: 0.4 }
                }
                className="h-full w-[124%] max-w-none -ml-[12%] object-cover object-center brightness-[1.03] contrast-[1.04]"
              />
            )}

            {/* Shallow Depth-of-Field Soft Focus Veils (top & bottom) */}
            <div
              className="absolute inset-x-0 top-0 h-[28%]"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.32) 60%, rgba(255,255,255,0) 100%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-[34%]"
              style={{
                background:
                  'linear-gradient(to top, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.42) 55%, rgba(255,255,255,0) 100%)',
              }}
            />
            {/* Soft Studio Raking Warmth */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 46% at 52% 54%, rgba(255,255,255,0.0) 0%, rgba(244,242,236,0.35) 100%)',
              }}
            />
          </div>

          {/* Macro Stitching Stage: Needle, Presser Foot, Contact Shadows & Golden Seam */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-[300px] w-full max-w-[780px]">
              <svg
                viewBox="0 0 780 300"
                className="h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  {/* Brushed Steel Needle Gradients */}
                  <linearGradient id="gsm-steel-shaft" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1E2022" />
                    <stop offset="28%" stopColor="#7C8085" />
                    <stop offset="48%" stopColor="#EAECEE" />
                    <stop offset="68%" stopColor="#9499A0" />
                    <stop offset="100%" stopColor="#17181A" />
                  </linearGradient>

                  <linearGradient id="gsm-clamp-metal" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#151618" />
                    <stop offset="32%" stopColor="#5D6166" />
                    <stop offset="56%" stopColor="#C8CCD0" />
                    <stop offset="100%" stopColor="#101112" />
                  </linearGradient>

                  <linearGradient id="gsm-foot-chrome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D7DADE" />
                    <stop offset="50%" stopColor="#868B91" />
                    <stop offset="100%" stopColor="#3B3E42" />
                  </linearGradient>

                  {/* Silk Golden Thread Gradient */}
                  <linearGradient id="gsm-gold-silk" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#B88312" />
                    <stop offset="35%" stopColor="#E9B63F" />
                    <stop offset="58%" stopColor="#F8DC7E" />
                    <stop offset="100%" stopColor="#C48F1A" />
                  </linearGradient>

                  <radialGradient id="gsm-needle-shadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#111111" stopOpacity="0.28" />
                    <stop offset="58%" stopColor="#111111" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#111111" stopOpacity="0" />
                  </radialGradient>

                  <radialGradient id="gsm-fabric-dimple" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#4A3D1F" stopOpacity="0.32" />
                    <stop offset="60%" stopColor="#6D5C34" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                  </radialGradient>

                  <filter id="gsm-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.4" />
                  </filter>

                  {/* Clip needle tip cleanly below fabric surface line (y = 198) */}
                  <clipPath id="gsm-above-fabric">
                    <rect x="0" y="0" width="780" height="199" />
                  </clipPath>
                </defs>

                {/* Seam Contact Shadow Line across fabric */}
                <line
                  x1="120"
                  y1="201"
                  x2="660"
                  y2="201"
                  stroke="rgba(17,17,17,0.06)"
                  strokeWidth="6"
                  filter="url(#gsm-soft-shadow)"
                />

                {/* Moving Fabric Golden Lockstitch Seam (advances left each stroke) */}
                <motion.g
                  initial={{ x: 0 }}
                  animate={
                    scene === 'stitching'
                      ? { x: fabricAdvanceKeyframes }
                      : { x: 0 }
                  }
                  transition={
                    scene === 'stitching'
                      ? { duration: 1.62, ease: 'easeInOut' }
                      : { duration: 0.3 }
                  }
                >
                  {Array.from({ length: STITCH_COUNT }, (_, idx) => {
                    const startX = 434 + idx * STITCH_STRIDE_PX;
                    const endX = startX + STITCH_DASH_LEN;
                    const appearDelay = (idx / STITCH_COUNT) * 1.48;
                    return (
                      <g key={idx}>
                        {/* Subtle recessed stitch shadow on cotton weave */}
                        <motion.line
                          x1={startX}
                          y1={200.8}
                          x2={endX}
                          y2={200.8}
                          stroke="#5A4518"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          initial={{ opacity: 0, pathLength: 0 }}
                          animate={
                            scene === 'stitching'
                              ? { opacity: 0.32, pathLength: 1 }
                              : { opacity: 0, pathLength: 0 }
                          }
                          transition={{
                            delay: appearDelay,
                            duration: 0.14,
                            ease: 'easeOut',
                          }}
                        />
                        {/* Raised Golden-Yellow Silk Thread */}
                        <motion.line
                          x1={startX}
                          y1={198.6}
                          x2={endX}
                          y2={198.6}
                          stroke="url(#gsm-gold-silk)"
                          strokeWidth="2.9"
                          strokeLinecap="round"
                          initial={{ opacity: 0, pathLength: 0 }}
                          animate={
                            scene === 'stitching'
                              ? { opacity: 1, pathLength: 1 }
                              : { opacity: 0, pathLength: 0 }
                          }
                          transition={{
                            delay: appearDelay,
                            duration: 0.14,
                            ease: 'easeOut',
                          }}
                        />
                        {/* Crisp Specular Fiber Highlight */}
                        <motion.line
                          x1={startX + 2}
                          y1={197.7}
                          x2={endX - 2}
                          y2={197.7}
                          stroke="#FFF1B8"
                          strokeWidth="0.9"
                          strokeLinecap="round"
                          initial={{ opacity: 0 }}
                          animate={
                            scene === 'stitching' ? { opacity: 0.85 } : { opacity: 0 }
                          }
                          transition={{
                            delay: appearDelay + 0.04,
                            duration: 0.12,
                          }}
                        />
                      </g>
                    );
                  })}
                </motion.g>

                {/* Ambient Needle Shadow Cast Onto Fabric */}
                <motion.ellipse
                  cx="434"
                  cy="200"
                  rx="24"
                  ry="5.5"
                  fill="url(#gsm-needle-shadow)"
                  animate={
                    scene === 'stitching'
                      ? {
                          scaleX: shadowScaleKeyframes,
                          scaleY: shadowScaleKeyframes,
                          opacity: 0.9,
                        }
                      : { scaleX: 0.72, scaleY: 0.72, opacity: 0.65 }
                  }
                  transition={
                    scene === 'stitching'
                      ? { duration: 1.62, ease: 'linear' }
                      : { duration: 0.6 }
                  }
                />

                {/* Fabric Compression Dimple at Puncture Moment */}
                <motion.ellipse
                  cx="434"
                  cy="199.5"
                  rx="11"
                  ry="3.4"
                  fill="url(#gsm-fabric-dimple)"
                  initial={{ opacity: 0 }}
                  animate={
                    scene === 'stitching'
                      ? { opacity: dimpleOpacityKeyframes }
                      : { opacity: 0 }
                  }
                  transition={
                    scene === 'stitching'
                      ? { duration: 1.62, ease: 'linear' }
                      : { duration: 0.2 }
                  }
                />

                {/* Presser Foot Silhouette (grounds the industrial precision) */}
                <motion.g
                  initial={{ y: -22, opacity: 0 }}
                  animate={{ y: 0, opacity: isMacroVisible ? 1 : 0 }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                >
                  {/* Rear presser shaft */}
                  <rect
                    x="413"
                    y="108"
                    width="9"
                    height="78"
                    rx="1.5"
                    fill="url(#gsm-clamp-metal)"
                    opacity="0.88"
                  />
                  {/* Curved ski foot resting slightly above cloth */}
                  <path
                    d="M398 192 C398 187, 405 186, 416 186 L454 186 C462 186, 469 183, 474 176 L478 179 C472 189, 464 193, 453 193 L402 193 C399 193, 398 192.6, 398 192 Z"
                    fill="url(#gsm-foot-chrome)"
                    opacity="0.92"
                  />
                </motion.g>

                {/* Reciprocating Sewing Needle & Tensioned Golden Thread */}
                <g clipPath="url(#gsm-above-fabric)">
                  <motion.g
                    initial={{ y: -56, opacity: 0 }}
                    animate={
                      scene === 'opening'
                        ? { y: -8, opacity: 1 }
                        : scene === 'stitching'
                        ? { y: needleYKeyframes, opacity: 1 }
                        : { y: -90, opacity: 0 }
                    }
                    transition={
                      scene === 'opening'
                        ? { duration: 0.78, ease: LUXURY_EASE }
                        : scene === 'stitching'
                        ? { duration: 1.62, ease: 'linear' }
                        : { duration: 0.5, ease: LUXURY_EASE }
                    }
                  >
                    {/* Upper Needle Bar Clamp */}
                    <rect
                      x="426"
                      y="24"
                      width="16"
                      height="52"
                      rx="2"
                      fill="url(#gsm-clamp-metal)"
                    />
                    <rect
                      x="421"
                      y="64"
                      width="26"
                      height="11"
                      rx="2"
                      fill="#18191B"
                    />
                    {/* Clamp Screw Detail */}
                    <circle cx="449" cy="69.5" r="4.5" fill="url(#gsm-clamp-metal)" />
                    <line
                      x1="446.5"
                      y1="69.5"
                      x2="451.5"
                      y2="69.5"
                      stroke="#111111"
                      strokeWidth="1.2"
                    />

                    {/* Precision Brushed-Steel Needle Shank & Blade */}
                    <rect
                      x="430"
                      y="75"
                      width="8"
                      height="32"
                      rx="2"
                      fill="url(#gsm-steel-shaft)"
                    />
                    <path
                      d="M430.8 107 L437.2 107 L435.8 178 L434 196 L432.2 178 Z"
                      fill="url(#gsm-steel-shaft)"
                    />
                    {/* Needle Groove Highlight */}
                    <line
                      x1="433.4"
                      y1="112"
                      x2="433.6"
                      y2="167"
                      stroke="#FFFFFF"
                      strokeWidth="0.7"
                      opacity="0.72"
                    />
                    {/* Oblong Needle Eye */}
                    <ellipse
                      cx="434"
                      cy="173"
                      rx="1.15"
                      ry="4.2"
                      fill="#1B1B1D"
                    />
                    <ellipse
                      cx="434"
                      cy="173"
                      rx="0.65"
                      ry="2.9"
                      fill="#E9B63F"
                    />

                    {/* Golden Upper Thread Feeding Through Tension Guide & Eye */}
                    <path
                      d="M 412 24 C 414 78, 424 128, 434 173"
                      stroke="url(#gsm-gold-silk)"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 434 173 C 438 184, 444 194, 456 198"
                      stroke="#E9B63F"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                  </motion.g>
                </g>
              </svg>
            </div>
          </div>

          {/* Quiet Commercial Opening Caption */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isMacroVisible ? 0.9 : 0,
              y: isMacroVisible ? 0 : 8,
            }}
            transition={{ delay: 0.25, duration: 0.6, ease: LUXURY_EASE }}
            className="absolute bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap font-headline text-title-md tracking-[0.14em] uppercase text-on-surface-muted sm:text-title-lg"
          >
            Every stitch tells a story
          </motion.p>
        </motion.div>
      )}

      {/* ============================================================
          SCENES 3, 4 & 5: MAGIC THREAD CONNECT, OFFICIAL LOGO & MESSAGE
          ============================================================ */}
      <div className="relative z-20 flex w-full max-w-2xl flex-col items-center px-6 text-center">
        {/* Scene 3: Flowing Golden Thread Connecting Into the Official Logo */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none relative -mb-3 h-20 w-full max-w-xl overflow-visible"
          >
            <svg
              viewBox="0 0 600 84"
              className="h-full w-full overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="gsm-connect-gold" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C48F1A" stopOpacity="0" />
                  <stop offset="18%" stopColor="#E9B63F" stopOpacity="0.95" />
                  <stop offset="68%" stopColor="#F5D374" stopOpacity="1" />
                  <stop offset="100%" stopColor="#B88312" stopOpacity="0.88" />
                </linearGradient>
              </defs>

              {/* Soft secondary silk shadow */}
              <motion.path
                d="M 10 66 C 120 66, 178 16, 268 42 C 330 60, 318 68, 300 76"
                stroke="#B88312"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  showConnectingThread
                    ? {
                        pathLength: 1,
                        opacity: showBrandMessage ? 0 : 0.14,
                      }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{
                  pathLength: { duration: 0.92, ease: LUXURY_EASE },
                  opacity: { duration: 0.55, ease: LUXURY_EASE },
                }}
              />

              {/* Primary sweeping golden thread travelling into logo center */}
              <motion.path
                d="M 10 64 C 120 64, 178 14, 268 40 C 330 58, 318 66, 300 74"
                stroke="url(#gsm-connect-gold)"
                strokeWidth="2.1"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  showConnectingThread
                    ? {
                        pathLength: 1,
                        opacity: showBrandMessage ? 0.35 : 0.95,
                      }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{
                  pathLength: { duration: 0.9, ease: LUXURY_EASE },
                  opacity: { duration: 0.5, ease: LUXURY_EASE },
                }}
              />
            </svg>
          </div>
        )}

        {/* Scene 4: Exact Official Uploaded Gopal Sewing Machines Logo Reveal */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.95, y: 12, filter: 'blur(4px)' }
          }
          animate={
            showBrandLogo
              ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, scale: 0.95, y: 12, filter: 'blur(4px)' }
          }
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="relative overflow-hidden rounded-sm bg-surface p-3"
        >
          <SafeImage
            src={IMAGES.logo}
            alt="Gopal Sewing Machines Since 1989 Official Logo"
            variant="logo"
            className="mx-auto h-auto w-64 object-contain sm:w-80 md:w-[340px]"
          />

          {/* Restrained Diagonal Golden Light Sweep */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-140%', opacity: 0 }}
              animate={
                showBrandLogo
                  ? { x: ['-140%', '240%'], opacity: [0, 0.72, 0] }
                  : { x: '-140%', opacity: 0 }
              }
              transition={{
                delay: 0.18,
                duration: 1.05,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-2/5 skew-x-[-22deg]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(233,182,63,0.34) 50%, transparent 100%)',
              }}
            />
          )}
        </motion.div>

        {/* Scene 5: Brand Message & Final Golden Thread Underline Flourish */}
        <div className="mt-5 flex flex-col items-center">
          <motion.h2
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10 }
            }
            animate={
              showBrandMessage ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="font-body text-title-md font-bold uppercase tracking-[0.22em] text-primary sm:text-title-lg"
          >
            GOPAL SEWING MACHINES
          </motion.h2>

          <motion.p
            initial={
              prefersReducedMotion
                ? { opacity: 1, letterSpacing: '0.32em' }
                : { opacity: 0, letterSpacing: '0.46em' }
            }
            animate={
              showBrandMessage
                ? { opacity: 1, letterSpacing: '0.32em' }
                : { opacity: 0, letterSpacing: '0.46em' }
            }
            transition={{ delay: 0.14, duration: 0.65, ease: LUXURY_EASE }}
            className="mt-1.5 font-body text-label-sm font-bold uppercase text-on-surface-muted"
          >
            SINCE 1989
          </motion.p>

          {/* Final Elegant Golden Thread Flourish Underneath */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 12"
            className="mt-3.5 h-3 w-52 sm:w-64"
            fill="none"
          >
            <motion.path
              d="M 12 6 L 116 6"
              stroke="#E9B63F"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                showBrandMessage
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ delay: 0.25, duration: 0.58, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M 124 6 L 136 6"
              stroke="#111111"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={
                showBrandMessage
                  ? { scaleX: 1, opacity: 0.85 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{ delay: 0.34, duration: 0.35, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M 248 6 L 144 6"
              stroke="#E9B63F"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                showBrandMessage
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ delay: 0.25, duration: 0.58, ease: LUXURY_EASE }}
            />
          </svg>
        </div>
      </div>

      {/* Ultra-Subtle Bottom Timeline Hairline (1.5px gold progress) */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-outline/40"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: SCENE_TIMINGS.transitionStart / 1000,
              ease: 'linear',
            }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-accent"
          />
        </div>
      )}
    </motion.div>
  );
}

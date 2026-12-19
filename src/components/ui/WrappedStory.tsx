"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import type { WrappedSlide } from "@/types";

interface WrappedStoryProps {
  slides: WrappedSlide[];
  open: boolean;
  onClose: () => void;
}

const SLIDE_MS = 6000;
const TICK_MS = 50;

/**
 * Full-screen, tap-through "Wrapped" story: one huge number per screen,
 * auto-advancing with Instagram-style progress segments. Tap the right side
 * (or →) to skip, left side (or ←) to go back, Space to pause, Esc to close.
 */
export function WrappedStory({ slides, open, onClose }: WrappedStoryProps) {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const go = useCallback(
    (delta: number) => {
      setElapsed(0);
      setIndex((i) => {
        const nextIndex = i + delta;
        if (nextIndex >= slides.length) {
          onClose();
          return i;
        }
        return Math.max(0, nextIndex);
      });
    },
    [slides.length, onClose]
  );

  // Reset and grab focus when opened; restore focus on close
  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setIndex(0);
    setElapsed(0);
    setPaused(false);
    dialogRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocusRef.current?.focus();
    };
  }, [open]);

  // Auto-advance (paused for reduced-motion users; they tap through)
  useEffect(() => {
    if (!open || paused || reduceMotion) return;
    const id = setInterval(() => setElapsed((e) => e + TICK_MS), TICK_MS);
    return () => clearInterval(id);
  }, [open, paused, reduceMotion]);

  useEffect(() => {
    if (elapsed >= SLIDE_MS) go(1);
  }, [elapsed, go]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  const slide = slides[index];

  return (
    <AnimatePresence>
      {open && slide && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Your Wrapped highlights"
          tabIndex={-1}
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full h-full sm:h-[min(88vh,780px)] sm:w-auto sm:aspect-[9/16] sm:rounded-2xl overflow-hidden shadow-2xl"
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.94 }}
            transition={{ duration: 0.3 }}
          >
            {/* Background crossfades between slides */}
            <AnimatePresence initial={false}>
              <motion.div
                key={index}
                className="absolute inset-0"
                style={{ background: slide.gradient }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>

            {/* Progress segments */}
            <div className="absolute top-0 inset-x-0 z-20 flex gap-1 p-3">
              {slides.map((s, i) => (
                <div key={s.value + i} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                  <div
                    className="h-full bg-white"
                    style={{
                      width:
                        i < index
                          ? "100%"
                          : i === index
                          ? `${reduceMotion ? 100 : (elapsed / SLIDE_MS) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="absolute top-6 inset-x-0 z-30 flex items-center justify-between px-4">
              <span className="text-white/90 text-xs font-bold uppercase tracking-[0.3em]">
                Justin&apos;s Wrapped
              </span>
              <div className="flex items-center gap-1">
                {!reduceMotion && (
                  <button
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Resume" : "Pause"}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15"
                  >
                    {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Tap zones */}
            <button
              aria-label="Previous"
              className="absolute left-0 top-0 bottom-0 w-1/3 z-10 cursor-w-resize"
              onClick={() => go(-1)}
            />
            <button
              aria-label="Next"
              className="absolute right-0 top-0 bottom-0 w-2/3 z-10 cursor-e-resize"
              onClick={() => go(1)}
            />

            {/* Slide content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                className="absolute inset-0 z-[15] flex flex-col justify-center px-7 sm:px-9 pointer-events-none"
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                variants={{ show: { transition: { staggerChildren: 0.18 } } }}
              >
                <motion.p
                  className="text-white/90 font-bold text-xl sm:text-2xl leading-snug mb-4"
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                >
                  {slide.kicker}
                </motion.p>
                <motion.p
                  className="text-white font-black tracking-tighter leading-[0.9] mb-6"
                  style={{ fontSize: "clamp(64px, 13vh, 120px)" }}
                  variants={{
                    hidden: { opacity: 0, scale: 0.6 },
                    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
                  }}
                >
                  {slide.value}
                </motion.p>
                <motion.p
                  className="text-white/90 text-base leading-relaxed"
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                >
                  {slide.caption}
                </motion.p>
                <motion.p
                  className="mt-6 text-white/80 text-xs font-bold uppercase tracking-[0.25em]"
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                >
                  {slide.source}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

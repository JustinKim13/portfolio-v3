"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { wrappedYears, wrappedSlides } from "@/constants";
import { WrappedStory } from "@/components/ui/WrappedStory";
import type { WrappedYear } from "@/types";
import { staggerContainer, fadeInUp } from "@/lib/motion";

const NOISE_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")";

interface WrappedCardProps {
  data: WrappedYear;
  index: number;
}

function WrappedCard({ data, index }: WrappedCardProps) {
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden flex flex-col cursor-default p-6 md:p-8"
      style={{ background: data.gradient }}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.12,
      }}
      whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: NOISE_TEXTURE,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Label + Year */}
        <div className="mb-4">
          <p className="text-white/90 text-xs font-bold uppercase tracking-[0.4em] mb-1">
            Spotify Wrapped
          </p>
          <h3
            className="font-black text-white leading-none"
            style={{ fontSize: "clamp(56px, 6vw, 80px)" }}
          >
            {data.year}
          </h3>
        </div>

        {/* Role */}
        <div className="mb-6">
          <p className="text-white/90 text-xs uppercase tracking-widest mb-1">
            Your top roles
          </p>
          <p className="text-white font-bold leading-snug text-lg md:text-xl">
            {data.headline}
          </p>
        </div>

        {/* Tracks */}
        <ul className="flex-1 space-y-2 flex flex-col">
          {data.points.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-3 bg-black/25 backdrop-blur-sm rounded-xl px-4 py-3"
            >
              <span className="text-white/85 text-xs font-mono w-4 flex-shrink-0 pt-0.5">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-white/80 text-[11px] font-bold uppercase tracking-wider mb-0.5">
                  {point.org}
                </span>
                <span className="block text-white text-sm leading-relaxed font-medium">
                  {point.text}
                </span>
              </span>
            </li>
          ))}
        </ul>

        {/* Bottom stat badge */}
        <div className="mt-6 self-start bg-white/20 backdrop-blur-sm rounded-full px-5 py-2">
          <p className="text-white text-xs font-bold">{data.stat}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section id="experience" className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section header */}
        <motion.div
          className="mb-10"
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.p
            className="text-sp-subdued text-xs uppercase tracking-widest mb-2"
            variants={fadeInUp}
          >
            Spotify Wrapped
          </motion.p>
          <motion.h2
            className="text-white text-4xl md:text-5xl font-black"
            variants={fadeInUp}
          >
            Year in Review
          </motion.h2>
          <motion.p className="text-sp-subdued mt-2" variants={fadeInUp}>
            Four years of shipping — most recent on top
          </motion.p>
          <motion.button
            variants={fadeInUp}
            onClick={() => setStoryOpen(true)}
            className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-sp-green hover:bg-sp-green-hover hover:scale-[1.03] transition-all px-6 py-3 text-black font-bold"
            data-cursor="hover"
          >
            <Play size={16} fill="currentColor" />
            Play my Wrapped
          </motion.button>
        </motion.div>

        <WrappedStory
          slides={wrappedSlides}
          open={storyOpen}
          onClose={() => setStoryOpen(false)}
        />

        {/* Card grid: uniform 2-up, most recent year first */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wrappedYears.map((yearData, i) => (
            <WrappedCard key={yearData.year} data={yearData} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

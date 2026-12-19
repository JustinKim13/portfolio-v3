"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase, Code2, Play } from "lucide-react";
import { wrappedSlides } from "@/constants";
import { WrappedStory } from "@/components/ui/WrappedStory";
import { getGreeting } from "@/lib/utils";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { NowPlayingCard } from "@/components/ui/NowPlayingCard";


const jumpCards = [
  {
    id: "wrapped",
    title: "Play my Wrapped",
    subtitle: "Highlights in 60 seconds",
    gradient: "linear-gradient(135deg, #1db954 0%, #065f46 100%)",
    icon: Play,
  },
  {
    id: "experience",
    title: "Experience",
    subtitle: "2023 – 2026",
    gradient: "linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)",
    icon: Briefcase,
  },
  {
    id: "projects",
    title: "Top Projects",
    subtitle: "5 projects, 2 live",
    gradient: "linear-gradient(135deg, #00b894 0%, #00cec9 100%)",
    icon: Code2,
  },
];

export function Hero() {
  const [storyOpen, setStoryOpen] = useState(false);

  const handleCardClick = (id: string) => {
    if (id === "wrapped") setStoryOpen(true);
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const greeting = getGreeting();


  return (
    <section
      id="hero"
      className={cn(
        "px-6 py-8 md:px-12 md:py-6",
        // Fill exactly one screen above the player bar so nothing sits cut
        // off at the fold; content is compact enough to fit at laptop sizes
        "min-h-screen md:min-h-[calc(100vh-var(--player-height))]",
        "flex flex-col justify-center"
      )}
      style={{
        background:
          "radial-gradient(ellipse at 20% 20%, rgba(29, 185, 84, 0.08) 0%, transparent 60%), var(--sp-dark)",
      }}
    >
      {/* Greeting header */}
      <motion.div
        className="mb-5"
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          className="text-sp-white font-black tracking-tight text-3xl md:text-4xl xl:text-5xl"
          variants={fadeInUp}
        >
          {greeting}, I&apos;m Justin
        </motion.h1>
        <motion.p className="text-sp-subdued mt-1.5" variants={fadeInUp}>
          MSCS @ UT Austin | UW-Madison CS / DS Grad
        </motion.p>
      </motion.div>


      <div className="grid lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_340px] gap-8 xl:gap-12 items-start">
        {/* Left column: the recruiter path */}
        <div className="min-w-0">
          {/* Jump-in cards: the Wrapped story plus the two sections recruiters want */}
          <motion.div
            className="mb-5"
            variants={staggerContainer(0.05, 0.25)}
            initial="hidden"
            animate="show"
          >
            <motion.h2
              className="text-sp-white font-bold text-lg mb-2.5"
              variants={fadeInUp}
            >
              Jump in
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {jumpCards.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.button
                    key={card.id}
                    variants={scaleIn}
                    onClick={() => handleCardClick(card.id)}
                    className={cn(
                      "relative flex items-center gap-3 rounded-md overflow-hidden",
                      "bg-sp-card hover:bg-sp-card-hover transition-colors text-left",
                      "h-16 pr-3 group"
                    )}
                    data-cursor="hover"
                  >
                    <div
                      className="w-16 h-full flex-shrink-0 flex items-center justify-center"
                      style={{ background: card.gradient }}
                    >
                      <Icon size={22} className="text-white" strokeWidth={2.25} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sp-white font-semibold text-sm truncate">
                        {card.title}
                      </p>
                      <p className="text-sp-subdued text-xs mt-0.5 truncate">
                        {card.subtitle}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* About me card — label lives inside the card to save a heading row */}
          <motion.div
            variants={staggerContainer(0.08, 0.4)}
            initial="hidden"
            animate="show"
          >
            <motion.div
              className="bg-sp-card rounded-xl p-5"
              variants={fadeInUp}
            >
              <p className="text-sp-subdued text-[11px] font-bold uppercase tracking-[0.2em] mb-2.5">
                About me
              </p>
              <p className="text-sp-text text-sm leading-normal">
                Hey! I&apos;m Justin Kim — an{" "}
                <span className="text-sp-green font-medium">
                  M.S. in Computer Science
                </span>{" "}
                student at{" "}
                <span className="text-sp-green font-medium">UT Austin</span>{" "}
                (expected May 2028) and a UW&ndash;Madison Computer Science and
                Data Science grad. I like working directly with the people who
                will use what I build: at Capital One I partnered with workflow
                engineers to turn a 2+ day manual process into an LLM tool that
                takes under an hour, and I co-founded MadLease, which I run end
                to end for 500+ users.
              </p>
              <p className="text-sp-text text-sm leading-normal mt-2.5">
                On the ML side, I focus on{" "}
                <span className="text-sp-green font-medium">LLM agents</span>
                {" "}&mdash; tool layers, retrieval, and evals &mdash; and
                I&apos;ve built language models from scratch to understand how
                they work.
              </p>
              <div className="mt-3.5 flex gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={cn(
                    "px-5 py-2 rounded-full bg-sp-green hover:bg-sp-green-hover",
                    "text-black text-sm font-bold transition-colors"
                  )}
                >
                  Get in touch
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "px-5 py-2 rounded-full border border-sp-card-hover",
                    "text-sp-white text-sm font-medium hover:border-sp-white transition-colors"
                  )}
                >
                  Resume
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Live Spotify showcase (the site's party trick) — stacks below the
            intro on mobile/tablet instead of disappearing, sits in its own
            column on desktop */}
        <div className="max-w-sm lg:max-w-none lg:-mt-[70px]">
          <NowPlayingCard />
        </div>
      </div>
      <WrappedStory
        slides={wrappedSlides}
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
      />
    </section>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Mail, Github, Linkedin } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/JustinKim13",
    icon: Github,
    color: "#ffffff",
    description: "See my code",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/justin-kim13",
    icon: Linkedin,
    color: "#0077b5",
    description: "Connect professionally",
  },
  {
    label: "Email",
    href: "mailto:jtkimmn13@gmail.com",
    icon: Mail,
    color: "#1db954",
    description: "jtkimmn13@gmail.com",
  },
];

const followLinks = socialLinks.filter((link) => link.label !== "GitHub");

export function Contact() {
  const [followOpen, setFollowOpen] = useState(false);
  const followRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (followRef.current && !followRef.current.contains(e.target as Node)) {
        setFollowOpen(false);
      }
    }
    if (followOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [followOpen]);

  return (
    <section
      id="contact"
      className="px-6 pt-20 pb-8 md:px-12 md:pt-32 md:pb-10 min-h-[60vh] flex flex-col justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 80% 80%, rgba(29, 185, 84, 0.06) 0%, transparent 60%)",
      }}
    >
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-xl"
      >
        {/* Spotify follow concept */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          variants={fadeInUp}
        >
          <div className="w-24 h-24 rounded-full bg-sp-green flex items-center justify-center flex-shrink-0">
            <span className="text-3xl font-black text-black">JK</span>
          </div>
          <div>
            <p className="text-sp-subdued text-xs uppercase tracking-widest mb-1">
              Artist
            </p>
            <h2 className="text-sp-white font-black text-3xl md:text-4xl">
              Justin Kim
            </h2>
            <p className="text-sp-subdued text-sm mt-1">
              MSCS @ UT Austin | UW-Madison CS / DS Grad
            </p>
          </div>
        </motion.div>

        {/* Follow buttons */}
        <motion.div className="flex gap-3 mb-10 relative" variants={fadeInUp}>
          <div ref={followRef} className="relative">
            <button
              onClick={() => setFollowOpen((o) => !o)}
              className={cn(
                "px-6 py-2.5 rounded-full font-bold text-sm",
                "bg-sp-green hover:bg-sp-green-hover text-black",
                "transition-colors"
              )}
            >
              Follow
            </button>
            <AnimatePresence>
              {followOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "absolute bottom-full mb-2 left-0 z-50",
                    "bg-sp-card border border-sp-card-hover rounded-xl shadow-xl",
                    "overflow-hidden min-w-[220px]"
                  )}
                >
                  {followLinks.map(({ label, href, icon: Icon, color, description }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      onClick={() => setFollowOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3",
                        "hover:bg-sp-card-hover transition-colors"
                      )}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${color}22` }}
                      >
                        <Icon size={15} style={{ color }} />
                      </div>
                      <div>
                        <p className="text-sp-white text-sm font-medium leading-none mb-0.5">
                          {label}
                        </p>
                        <p className="text-sp-subdued text-xs">{description}</p>
                      </div>
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "px-6 py-2.5 rounded-full font-medium text-sm",
              "border border-sp-card-hover text-sp-white",
              "hover:border-sp-white transition-colors"
            )}
          >
            Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="space-y-3 mb-10"
          variants={staggerContainer(0.08, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {socialLinks.map(({ label, href, icon: Icon, color, description }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              variants={fadeInUp}
              className={cn(
                "flex items-center gap-4 p-4 rounded-xl",
                "bg-sp-card hover:bg-sp-card-hover transition-colors group"
              )}
              data-cursor="hover"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${color}22` }}
              >
                <Icon size={18} style={{ color }} />
              </div>
              <div className="flex-1">
                <p className="text-sp-white font-medium text-sm">{label}</p>
                <p className="text-sp-subdued text-xs">{description}</p>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4 text-sp-subdued group-hover:text-sp-white transition-colors"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.a>
          ))}
        </motion.div>

        {/* Liner notes — the site is a project too */}
        <motion.div
          variants={fadeInUp}
          className="rounded-xl border border-sp-card p-5"
        >
          <p className="text-sp-subdued text-[11px] font-bold uppercase tracking-[0.2em] mb-2">
            Liner Notes
          </p>
          <p className="text-sp-text text-sm leading-relaxed">
            This site is a project too — Next.js App Router, TypeScript,
            Tailwind, and Framer Motion, with a live Spotify Web API
            integration that caches access tokens in Redis and rotates its own
            refresh tokens so the player never goes stale.
          </p>
          <a
            href="https://github.com/JustinKim13/portfolio-v3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 text-sp-green hover:text-sp-green-hover text-sm font-medium transition-colors"
            data-cursor="hover"
          >
            <Github size={14} />
            Read the source
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home, Briefcase, Code2, Cpu, Mail } from "lucide-react";

export const navItems = [
  { href: "#hero", label: "Home", icon: Home },
  { href: "#experience", label: "Experience", icon: Briefcase },
  { href: "#projects", label: "Projects", icon: Code2 },
  { href: "#skills", label: "Skills", icon: Cpu },
  { href: "#contact", label: "Contact", icon: Mail },
];

/**
 * Section navigation shared by the sidebar and the mobile tab bar. On the
 * home page it smooth-scrolls; on other pages (case studies) it routes home
 * to the section.
 */
export function useSectionNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (mostVisible) setActiveSection(mostVisible.target.id);
      },
      { threshold: 0.3 }
    );
    navItems.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  const navigate = (href: string) => {
    if (!isHome) {
      router.push(`/${href}`);
      return;
    }
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return { navigate, activeSection: isHome ? activeSection : null };
}

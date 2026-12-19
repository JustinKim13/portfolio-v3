"use client";

import { cn } from "@/lib/utils";
import { useSectionNav, navItems } from "@/hooks/useSectionNav";

/**
 * Spotify-style bottom tab bar — mobile has no sidebar, so without this
 * there is no way to jump between sections on a phone.
 */
export function MobileNav() {
  const { navigate, activeSection } = useSectionNav();

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 md:hidden",
        "h-[52px] bg-sp-black border-t border-sp-card",
        "flex items-stretch justify-around"
      )}
      aria-label="Section navigation"
    >
      {navItems.map(({ href, label, icon: Icon }) => {
        const isActive = activeSection === href.slice(1);
        return (
          <button
            key={href}
            onClick={() => navigate(href)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 flex-1",
              "transition-colors",
              isActive ? "text-sp-white" : "text-sp-subdued"
            )}
            aria-label={label}
            aria-current={isActive ? "true" : undefined}
          >
            <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[9px] font-medium">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

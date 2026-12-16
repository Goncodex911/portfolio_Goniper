"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { Button } from "@/components/ui/button";

const root = () => document.documentElement;
const isDark = () => root().classList.contains("dark");
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};

export function ThemeToggle({ lang }: { lang: Locale }) {
  // The server cannot know the theme; the real value arrives right after hydration.
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const toggle = () => {
    const next = !isDark();
    root().classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage blocked: the switch still works for this page view.
    }
  };
  return (
    <Button
      variant="outline"
      size="icon-sm"
      aria-pressed={dark}
      aria-label={getDictionary(lang).theme.dark}
      onClick={toggle}
    >
      {/* CSS picks the icon, so it is right before hydration too. */}
      <Sun aria-hidden className="hidden dark:block" />
      <Moon aria-hidden className="dark:hidden" />
    </Button>
  );
}

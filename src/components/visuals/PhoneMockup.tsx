"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Dumbbell, BookOpen, Apple, Bot, Building2, Footprints, Trophy } from "lucide-react";
import { cx } from "@/lib/utils";

// Taken in the app's guest mode, so every name and number in them is made up.
// Never put screenshots of a real club here.
const SCREENS = [
  { id: "home", icon: LayoutGrid, file: "home-phone" },
  { id: "workout", icon: Dumbbell, file: "workout" },
  { id: "exercises", icon: BookOpen, file: "library" },
  { id: "nutrition", icon: Apple, file: "nutrition" },
  { id: "coach", icon: Bot, file: "coach" },
  { id: "smartGym", icon: Building2, file: "smart-gym" },
  { id: "run", icon: Footprints, file: "run-live" },
  { id: "league", icon: Trophy, file: "league" },
] as const;

export function PhoneMockup() {
  const t = useTranslations("hero.tabs");
  const locale = useLocale();
  const [active, setActive] = useState<(typeof SCREENS)[number]["id"]>("home");

  return (
    <div className="mx-auto w-[270px] sm:w-[300px]">
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[42px] border-[8px] border-[#171b3a] bg-[#f8f9fc] shadow-lift">
        <AnimatePresence initial={false}>
          {SCREENS.filter((s) => s.id === active).map((screen) => (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <Image
                src={`/screenshots/${locale}/${screen.file}.webp`}
                alt={t(screen.id)}
                fill
                className="object-cover object-top"
                priority={screen.id === "home"}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {SCREENS.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className={cx(
              "flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl border px-1 text-[11px] font-medium leading-tight transition-colors",
              active === id
                ? "border-blue bg-blue text-white"
                : "border-line bg-card text-ink-2 hover:border-blue hover:text-blue"
            )}
          >
            <Icon size={16} aria-hidden="true" />
            {t(id)}
          </button>
        ))}
      </div>
    </div>
  );
}

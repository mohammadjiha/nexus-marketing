"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Sparkles, MousePointerClick } from "lucide-react";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { Link } from "@/i18n/navigation";
import { PhoneMockup } from "@/components/visuals/PhoneMockup";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-36 sm:pt-44"
    >
      {/* Ambient gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-brand-gradient opacity-[0.08] blur-3xl"
      />

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        animate="visible"
        className="container-px mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2"
      >
        <div className="max-w-xl">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-card px-3.5 py-1.5 text-xs font-semibold text-blue"
          >
            <Sparkles size={13} /> {t("eyebrow")}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[clamp(2.25rem,5.5vw,3.75rem)] font-black leading-[1.08] tracking-tight text-ink"
          >
            {t("title")}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {t("subtitle")}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <StoreButtons tone="primary" />
            <Link
              href="/#features"
              className="inline-flex items-center rounded-btn border border-line px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-blue hover:text-blue"
            >
              {t("ctaSecondary")}
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6"
          >
            <span className="text-sm font-semibold text-ink-2">{t("stats.diet")}</span>
            <span className="text-sm font-semibold text-ink-2">{t("stats.exercises")}</span>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="relative flex justify-center"
        >
          <div className="flex flex-col items-center">
            <PhoneMockup />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted"
            >
              <MousePointerClick size={13} className="text-blue" />
              {t("tryHint")}
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

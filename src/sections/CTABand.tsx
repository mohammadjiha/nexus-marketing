"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function CTABand() {
  const t = useTranslations("ctaBand");

  return (
    <section className="relative overflow-hidden bg-brand-gradient py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container-px relative mx-auto max-w-3xl text-center"
      >
        <motion.h2 variants={fadeUp} className="text-[clamp(2rem,4.5vw,3.2rem)] font-black text-white">
          {t("title")}
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-white/80">
          {t("subtitle")}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9">
          <StoreButtons tone="onBrand" className="justify-center" />
        </motion.div>
      </motion.div>
    </section>
  );
}

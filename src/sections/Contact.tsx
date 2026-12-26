"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail, MessageCircle, LifeBuoy } from "lucide-react";
import { Email } from "@/components/ui/Email";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site";
import { localePath } from "@/i18n/navigation";

export function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();

  const channels = [
    { icon: Mail, label: t("email"), value: <Email />, href: `mailto:${CONTACT_EMAIL}` },
    {
      icon: MessageCircle,
      label: t("whatsapp"),
      value: <bdi dir="ltr">{WHATSAPP_NUMBER}</bdi>,
      href: `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`,
    },
    { icon: LifeBuoy, label: t("support"), value: t("supportCta"), href: localePath("/support", locale) },
  ];

  return (
    <section id="contact" className="py-section-sm sm:py-section">
      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container-px mx-auto max-w-6xl"
      >
        <motion.p variants={fadeUp} className="text-xs font-bold uppercase tracking-widest text-blue">
          {t("eyebrow")}
        </motion.p>
        <motion.h2 variants={fadeUp} className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-black text-ink">
          {t("title")}
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-muted">
          {t("subtitle")}
        </motion.p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <motion.a
              key={href}
              variants={fadeUp}
              href={href}
              className="flex items-center gap-3 rounded-card border border-line bg-card p-5 shadow-soft transition-shadow hover:shadow-lift"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-muted">{label}</span>
                <span className="block text-sm font-bold text-ink">{value}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

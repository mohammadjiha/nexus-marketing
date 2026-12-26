"use client";

import { useTranslations } from "next-intl";
import { Apple, PlayCircle } from "lucide-react";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/site";
import { cx } from "@/lib/utils";

const base =
  "inline-flex items-center gap-2 rounded-btn px-6 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5";
const tones = {
  primary: "bg-blue text-white shadow-soft hover:shadow-lift",
  onBrand: "bg-white text-[#252b5c]",
  outline: "border border-line text-ink hover:border-blue hover:text-blue",
};

export function StoreButtons({ tone, className }: { tone: keyof typeof tones; className?: string }) {
  const t = useTranslations("stores");
  return (
    <div className={cx("flex flex-wrap items-center gap-3", className)}>
      <a href={APP_STORE_URL} className={cx(base, tones[tone])}>
        <Apple size={18} aria-hidden="true" /> {t("appStore")}
      </a>
      {GOOGLE_PLAY_URL && (
        <a href={GOOGLE_PLAY_URL} className={cx(base, tones[tone])}>
          <PlayCircle size={18} aria-hidden="true" /> {t("googlePlay")}
        </a>
      )}
    </div>
  );
}

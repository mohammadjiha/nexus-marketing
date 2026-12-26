import { useLocale, useTranslations } from "next-intl";
import { Logo } from "@/components/ui/Logo";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const columns = [
    {
      title: t("columns.product.title"),
      items: [
        { label: t("columns.product.features"), href: "/#features" },
        { label: t("columns.product.coaches"), href: "/#audience" },
        { label: t("columns.product.gyms"), href: "/#audience" },
      ],
    },
    {
      title: t("columns.company.title"),
      items: [
        { label: t("columns.company.about"), href: "/#top" },
        { label: t("columns.company.contact"), href: "/#contact" },
        { label: t("columns.company.faq"), href: "/#faq" },
        { label: t("columns.company.support"), href: "/support" },
      ],
    },
    {
      title: t("columns.legal.title"),
      items: [
        { label: t("columns.legal.terms"), href: "/terms" },
        { label: t("columns.legal.deleteAccount"), href: "/delete-account" },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/#top" className="flex items-center gap-2 text-lg font-black text-ink">
              <Logo />
              {nav("brand")}
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">{t("tagline")}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-ink">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.title === t("columns.legal.title") && (
                  <li>
                    {/* One page holds both languages, so it takes no locale prefix. */}
                    <a
                      href={locale === "en" ? "/privacy#en" : "/privacy"}
                      className="text-sm text-muted transition-colors hover:text-blue"
                    >
                      {t("columns.legal.privacy")}
                    </a>
                  </li>
                )}
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-blue"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            {t("storeLabel")}
          </span>
          <StoreButtons tone="outline" />
        </div>

        <div className="mt-12 border-t border-line pt-6 text-xs text-muted">
          {t("copyright", { year })}
        </div>
      </div>
    </footer>
  );
}

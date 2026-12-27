"use client";

import { useLocale } from "next-intl";
import Link from "next/link";
import { Curtain } from "@/components/animations/Curtain";
import { Portrait } from "@/components/ui/Portrait";
import { SITE_CONFIG } from "@/lib/constants";
import { stats } from "@/data/skills";

const COPY = {
  en: {
    name: ["Mohamed", "Abdelhamed."],
    role: "Full-Stack Developer",
    focus: "Frontend Specialist",
    tagline: "I take a product from a rough idea to a fast, bilingual app in production.",
    cta: "View my work",
    contact: "Contact me",
    available: "Available for opportunities",
  },
  ar: {
    name: ["محمد", "عبدالحميد."],
    role: "مطور Full-Stack",
    focus: "متخصص Frontend",
    tagline: "باخد المنتج من مجرد فكرة لحد تطبيق سريع بلغتين شغال عند المستخدمين.",
    cta: "شوف أعمالي",
    contact: "تواصل معي",
    available: "متاح لفرص جديدة",
  },
} as const;

const LABELS = {
  en: { stages: ["Idea", "Code", "Design"], skip: "Skip" },
  ar: { stages: ["الفكرة", "الكود", "التصميم"], skip: "تخطي" },
} as const;

type Lang = keyof typeof COPY;
type Mode = "sketch" | "code" | "design";

/** The same screen drawn as a sketch, as code, or as the finished design. */
function Screen({ mode, lang, main }: { mode: Mode; lang: Lang; main?: boolean }) {
  const t = COPY[lang];
  const isDesign = mode === "design";
  const code = (value: string) => (mode === "code" ? value : undefined);
  const Heading = main ? "h1" : "div";

  return (
    <div className={`screen screen-${mode}`} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="screen-grid">
        <div className="screen-copy">
          <p className="screen-pill" data-code={code("<Availability status={status} />")}>
            <i aria-hidden />
            {t.available}
          </p>
          <Heading className="screen-name" data-code={code("<h1>\n  {developer.name}\n</h1>")}>
            {t.name[0]}
            <br />
            <em>{t.name[1]}</em>
          </Heading>
          <p className="screen-role" data-code={code('<Role focus="frontend" />')}>
            {t.role} · <em>{t.focus}</em>
          </p>
          <p className="screen-tagline" data-code={code('<p>{t("hero.tagline")}</p>')}>
            {t.tagline}
          </p>
          <div className="screen-actions">
            {isDesign ? (
              <>
                <Link href={`/${lang}/projects`} className="btn-solid">
                  {t.cta}
                </Link>
                <Link href={`/${lang}/contact`} className="btn-ghost">
                  {t.contact}
                </Link>
              </>
            ) : (
              <span className="screen-box" data-code={code('<Button href="/projects" />')}>
                {t.cta}
              </span>
            )}
          </div>
        </div>

        {isDesign ? (
          <Portrait src="/images/portrait.webp" alt={SITE_CONFIG.name} priority={main} className="screen-photo" />
        ) : (
          <div
            className="screen-photo screen-box screen-placeholder"
            data-code={code('<Portrait\n  src="/me.webp"\n  alt={developer.name}\n  priority\n/>')}
          >
            <span>{lang === "ar" ? "صورتي هنا" : "my photo here"}</span>
          </div>
        )}
      </div>

      <div className="screen-stats">
        {stats.map((stat, i) => (
          <div key={stat.value} className="screen-box" data-code={code(`stats[${i}]`)}>
            <b dir="ltr">{stat.value}</b>
            <span>{stat.label[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const locale: Lang = useLocale() === "ar" ? "ar" : "en";
  const { stages, skip } = LABELS[locale];

  return (
    <Curtain
      skipLabel={skip}
      still={2}
      stages={[
        { label: stages[0], content: <Screen mode="sketch" lang={locale} /> },
        { label: stages[1], content: <Screen mode="code" lang={locale} /> },
        { label: stages[2], content: <Screen mode="design" lang={locale} main /> },
      ]}
    />
  );
}

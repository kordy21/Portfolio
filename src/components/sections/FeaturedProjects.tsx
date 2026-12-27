import type { CSSProperties } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { getFeaturedProjects } from "@/data/projects";
import { getLocalizedValue } from "@/lib/utils";

export function FeaturedProjects() {
  const t = useTranslations("projects");
  const locale = useLocale();
  const featured = getFeaturedProjects();

  return (
    <section className="section-spacing border-t border-border overflow-hidden">
      <div className="container-custom">
        <Reveal className="text-center mb-10">
          <h2 className="text-display-1 font-bold tracking-tight">{t("featured")}</h2>
          <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
        </Reveal>

        {/* Fanned deck on wide screens, plain grid below */}
        <ul className="deck">
          {featured.map((project, i) => {
            // first project in the middle, the rest alternate to either side
            const side = i % 2 ? -Math.ceil(i / 2) : i / 2;
            const offset = side + (featured.length % 2 ? 0 : 0.5);
            return (
              <li
                key={project.slug}
                className="deck-card"
                style={
                  {
                    "--offset": offset,
                    "--lift": Math.abs(offset),
                    zIndex: featured.length - i,
                  } as CSSProperties
                }
              >
                <Link href={`/${locale}/projects/${project.slug}`}>
                  <div className="relative aspect-[16/10] bg-muted">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 50vw, 380px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-sm">{getLocalizedValue(project.title, locale)}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {getLocalizedValue(project.category, locale)}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center">
          <Link href={`/${locale}/projects`} className="btn-solid">
            {t("all")}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

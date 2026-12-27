import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Curtain, type CurtainStage } from "@/components/animations/Curtain";
import type { Project } from "@/data/projects";
import { getLocalizedValue } from "@/lib/utils";

const LABELS = {
  en: {
    idea: "The idea",
    code: "The code",
    design: "The design",
    sample: "Illustrative example, not the project's source",
    live: "Visit site",
    skip: "Skip",
  },
  ar: {
    idea: "الفكرة",
    code: "الكود",
    design: "التصميم",
    sample: "مثال توضيحي، مش كود المشروع الأصلي",
    live: "زيارة الموقع",
    skip: "تخطي",
  },
};

/** Project walkthrough: idea, then code (when there is a sample), then design. */
export function BuildStory({ project, locale }: { project: Project; locale: string }) {
  const t = locale === "ar" ? LABELS.ar : LABELS.en;
  const title = getLocalizedValue(project.title, locale);

  const stages: CurtainStage[] = [
    {
      label: t.idea,
      content: (
        <div className="story story-idea">
          <span className="story-kicker">{t.idea}</span>
          <p className="story-headline">{getLocalizedValue(project.shortDescription, locale)}</p>
          <p className="story-text">{getLocalizedValue(project.challenge, locale)}</p>
        </div>
      ),
    },
  ];

  if (project.codeSample) {
    stages.push({
      label: t.code,
      content: (
        <div className="story story-code">
          <span className="story-kicker">{t.code}</span>
          <pre dir="ltr">
            <code>{project.codeSample}</code>
          </pre>
          <p className="story-note">{t.sample}</p>
        </div>
      ),
    });
  }

  stages.push({
    label: t.design,
    content: (
      <div className="story story-design">
        <span className="story-kicker">{t.design}</span>
        <div className="story-shot">
          <Image src={project.image} alt={title} fill sizes="(max-width: 1100px) 100vw, 1000px" />
        </div>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-solid">
            <ExternalLink size={15} />
            {t.live}
          </a>
        )}
      </div>
    ),
  });

  return <Curtain stages={stages} skipLabel={t.skip} />;
}

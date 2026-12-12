"use client";

import Image from "next/image";
import type { Project, Zone } from "@portfolio/shared";
import { filterByZone } from "@portfolio/shared/format";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const filters = ["all", "fullstack", "mobile", "ai"] as const satisfies readonly (Zone | "all")[];

// Stand-in until real screenshots exist (projects have no images yet).
const placeholder: Record<Zone, string> = {
  fullstack: "from-sky-500/30 to-indigo-500/30",
  mobile: "from-emerald-500/30 to-teal-500/30",
  ai: "from-fuchsia-500/30 to-violet-500/30",
};

function ProjectCard({ project: p, lang }: { project: Project; lang: Locale }) {
  const dict = getDictionary(lang);
  const links = [
    [dict.actions.sourceCode, p.links.github],
    [dict.actions.liveDemo, p.links.demo],
  ] as const;
  const cover = p.images[0];

  return (
    <Card className="h-full pt-0">
      {cover ? (
        <Image
          src={cover}
          alt=""
          width={640}
          height={360}
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className={`flex aspect-video items-center justify-center bg-linear-to-br text-2xl font-semibold ${placeholder[p.zone]}`}
        >
          {p.name}
        </div>
      )}
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2 text-lg">
          <h3>{p.name}</h3>
          <Badge variant="secondary">{dict.zones[p.zone]}</Badge>
        </CardTitle>
        <CardDescription>{p.subtitle[lang]}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <p>{p.summary[lang]}</p>
        <ul className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li key={t}>
              <Badge variant="outline">{t}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        {links.map(
          ([label, href]) =>
            href && (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                {label}
                <span className="sr-only"> {dict.actions.newTab}</span>
              </a>
            ),
        )}
      </CardFooter>
    </Card>
  );
}

// Client only for the filter; every card is already in the server HTML ("all" is the default tab).
export function ProjectGrid({ projects, lang }: { projects: Project[]; lang: Locale }) {
  const dict = getDictionary(lang);
  return (
    <Tabs defaultValue="all">
      <TabsList aria-label={dict.zones.label} className="self-start">
        {filters.map((f) => (
          <TabsTrigger key={f} value={f}>
            {dict.zones[f]}
          </TabsTrigger>
        ))}
      </TabsList>
      {filters.map((f) => (
        <TabsContent key={f} value={f}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {filterByZone(projects, f).map((p) => (
              <li key={p.id}>
                <ProjectCard project={p} lang={lang} />
              </li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}

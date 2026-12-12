"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CircuitBoard,
  Cloud,
  Cpu,
  ExternalLink,
  Github,
  LayoutGrid,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState, type ComponentType } from "react";
import LavaLampBackground from "@/components/LavaLampBackground";
import { blogPosts, blogUrl, type BlogPost } from "../data/blog";
import { projectsData, type ProjectArea, type ProjectPost } from "../data/projects";

type Project = (typeof projectsData)[number];
type Filter = ProjectArea | "all";
type IconType = ComponentType<{ className?: string }>;

type AreaMeta = {
  label: string;
  blurb: string;
  icon: IconType;
  // Full class strings so Tailwind keeps them in the build.
  dot: string;
  chip: string;
  bar: string;
  ring: string;
  text: string;
  tabActive: string;
};

const AREAS: Record<ProjectArea, AreaMeta> = {
  cloud: {
    label: "Cloud & Infra",
    blurb: "Kubernetes fleets, GitOps, IaC, observability and infrastructure security.",
    icon: Cloud,
    dot: "bg-sky-500",
    chip: "bg-sky-500/10 text-sky-700 ring-sky-500/20",
    bar: "from-sky-400 via-sky-500 to-indigo-500",
    ring: "hover:ring-sky-300/70",
    text: "text-sky-700",
    tabActive: "bg-sky-600 text-white shadow-sky-600/25",
  },
  ai: {
    label: "AI & Edge",
    blurb: "Agents, NPUs, FPGAs and on-device vision.",
    icon: BrainCircuit,
    dot: "bg-violet-500",
    chip: "bg-violet-500/10 text-violet-700 ring-violet-500/20",
    bar: "from-violet-400 via-fuchsia-500 to-pink-500",
    ring: "hover:ring-violet-300/70",
    text: "text-violet-700",
    tabActive: "bg-violet-600 text-white shadow-violet-600/25",
  },
  embedded: {
    label: "Embedded & IoT",
    blurb: "ESP-IDF and STM32 firmware, field protocols and connected sensors.",
    icon: Cpu,
    dot: "bg-emerald-500",
    chip: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20",
    bar: "from-emerald-400 via-teal-500 to-cyan-500",
    ring: "hover:ring-emerald-300/70",
    text: "text-emerald-700",
    tabActive: "bg-emerald-600 text-white shadow-emerald-600/25",
  },
  hardware: {
    label: "Hardware & PCB",
    blurb: "KiCad boards, power electronics and dataloggers.",
    icon: CircuitBoard,
    dot: "bg-amber-500",
    chip: "bg-amber-500/10 text-amber-700 ring-amber-500/20",
    bar: "from-amber-400 via-orange-500 to-rose-500",
    ring: "hover:ring-amber-300/70",
    text: "text-amber-700",
    tabActive: "bg-amber-600 text-white shadow-amber-600/25",
  },
  apps: {
    label: "Apps & Web",
    blurb: "Android apps, accessibility tools and websites.",
    icon: Smartphone,
    dot: "bg-rose-500",
    chip: "bg-rose-500/10 text-rose-700 ring-rose-500/20",
    bar: "from-rose-400 via-pink-500 to-fuchsia-500",
    ring: "hover:ring-rose-300/70",
    text: "text-rose-700",
    tabActive: "bg-rose-600 text-white shadow-rose-600/25",
  },
};

const AREA_ORDER: ProjectArea[] = ["cloud", "ai", "embedded", "hardware", "apps"];

// True for a link to one repository (owner/name), not an org or profile page.
function isRepoLink(link?: string) {
  if (!link) return false;
  try {
    const url = new URL(link);
    return url.hostname === "github.com" && url.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
}

function postsFor(project: Project): ProjectPost[] {
  const fromBlog = blogPosts
    .filter((p) => p.projects?.includes(project.title))
    .map(({ title, url, date }) => ({ title, url, date }));
  const seen = new Set<string>();
  const out: ProjectPost[] = [];
  for (const post of [...(project.posts ?? []), ...fromBlog]) {
    if (seen.has(post.url)) continue;
    seen.add(post.url);
    out.push(post);
  }
  return out;
}

function earliestYear(projects: Project[]) {
  const years = projects.flatMap((p) => (p.duration ?? "").match(/\d{4}/g) ?? []).map(Number);
  return years.length ? Math.min(...years) : undefined;
}

function matches(project: Project, query: string) {
  if (!query) return true;
  const haystack = [project.title, project.description, project.associatedWith ?? "", ...project.skills]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function AreaChip({ area }: { area: ProjectArea }) {
  const meta = AREAS[area];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ring-1 ${meta.chip}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {meta.label}
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const posts = postsFor(project);
  if (!project.link && posts.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
        >
          <Github className="h-3.5 w-3.5" />
          {isRepoLink(project.link) ? "Source" : "GitHub"}
          <ArrowUpRight className="h-3 w-3 opacity-70" />
        </a>
      )}
      {posts.slice(0, 2).map((post) => (
        <a
          key={post.url}
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          title={post.title}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Write-up
        </a>
      ))}
    </div>
  );
}

function ProjectImage({ project, frame }: { project: Project; frame: string }) {
  const meta = AREAS[project.area];
  const Icon = meta.icon;
  const src = project.images?.[0];
  return (
    <div className={`relative overflow-hidden bg-slate-900 ${frame}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
        />
      ) : (
        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${meta.bar}`}>
          <Icon className="h-10 w-10 text-white/80" />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
      {isRepoLink(project.link) && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          <Github className="h-3 w-3" />
          Open source
        </span>
      )}
    </div>
  );
}

function Meta({ project }: { project: Project }) {
  const parts = [project.duration, project.associatedWith].filter(Boolean);
  if (parts.length === 0) return null;
  return <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">{parts.join("  ·  ")}</p>;
}

function Skills({ skills, max = 4 }: { skills: string[]; max?: number }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
      {skills.slice(0, max).map((skill) => (
        <li
          key={skill}
          className="rounded-md bg-slate-900/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-900/[0.06]"
        >
          {skill}
        </li>
      ))}
      {skills.length > max && (
        <li className="rounded-md px-1.5 py-0.5 text-[11px] font-medium text-slate-400">+{skills.length - max}</li>
      )}
    </ul>
  );
}

const cardShell =
  "group relative flex flex-col overflow-hidden bg-white/75 ring-1 ring-white/80 backdrop-blur-xl transition-[box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1";

function ProjectCard({ project, index, reduced }: { project: Project; index: number; reduced: boolean }) {
  const [open, setOpen] = useState(false);
  const meta = AREAS[project.area];
  const long = project.description.length > 170;
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index % 3, 2) * 0.06, ease: "easeOut" }}
      className={`${cardShell} h-full rounded-3xl shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.18)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-20px_rgba(15,23,42,0.35)] ${meta.ring}`}
    >
      <div className={`h-1 w-full bg-gradient-to-r ${meta.bar}`} />
      <ProjectImage project={project} frame="aspect-[5/3]" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="space-y-1.5">
          <Meta project={project} />
          <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-slate-900">{project.title}</h3>
        </div>
        <div className="flex-1">
          <p className={`text-sm leading-relaxed text-slate-600 ${open ? "" : "line-clamp-3"}`}>{project.description}</p>
          {long && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={`mt-1 text-xs font-semibold ${meta.text} hover:underline focus-visible:underline focus-visible:outline-none`}
            >
              {open ? "Show less" : "Read more"}
            </button>
          )}
        </div>
        <Skills skills={project.skills} />
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  );
}

type FeaturedVariant = "hero" | "tile" | "wide";

const FEATURED_LAYOUT: Record<FeaturedVariant, { card: string; frame: string; body: string; title: string; text: string }> = {
  hero: {
    card: "md:col-span-2 lg:col-span-2 lg:row-span-2",
    frame: "aspect-[16/10] lg:aspect-auto lg:min-h-[300px] lg:flex-1",
    body: "p-6 md:p-7",
    title: "text-2xl md:text-[28px] leading-tight",
    text: "text-[15px] line-clamp-4",
  },
  tile: {
    card: "",
    frame: "aspect-[5/3]",
    body: "p-5",
    title: "text-lg leading-snug",
    text: "text-sm line-clamp-3",
  },
  wide: {
    card: "md:col-span-2 lg:col-span-2 lg:flex-row",
    frame: "aspect-[5/3] lg:aspect-auto lg:w-[46%] lg:shrink-0",
    body: "p-5 lg:justify-center",
    title: "text-lg leading-snug",
    text: "text-sm line-clamp-3",
  },
};

function FeaturedCard({
  project,
  variant,
  reduced,
  index,
}: {
  project: Project;
  variant: FeaturedVariant;
  reduced: boolean;
  index: number;
}) {
  const meta = AREAS[project.area];
  const l = FEATURED_LAYOUT[variant];
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 + index * 0.08, ease: "easeOut" }}
      className={`${cardShell} rounded-[28px] bg-white/80 shadow-[0_2px_4px_rgba(15,23,42,0.04),0_20px_48px_-24px_rgba(15,23,42,0.35)] hover:shadow-[0_4px_8px_rgba(15,23,42,0.06),0_32px_64px_-24px_rgba(15,23,42,0.45)] ${meta.ring} ${l.card}`}
    >
      <ProjectImage project={project} frame={l.frame} />
      <div className={`flex flex-col gap-3 ${l.body}`}>
        <div className="flex flex-wrap items-center gap-2">
          <AreaChip area={project.area} />
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            <Sparkles className="h-3 w-3" />
            Featured
          </span>
        </div>
        <Meta project={project} />
        <h3 className={`font-semibold tracking-tight text-slate-900 ${l.title}`}>{project.title}</h3>
        <p className={`leading-relaxed text-slate-600 ${l.text}`}>{project.description}</p>
        <Skills skills={project.skills} max={variant === "hero" ? 6 : 4} />
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col gap-3 rounded-3xl bg-white/75 p-5 ring-1 ring-white/80 backdrop-blur-xl transition-[box-shadow,transform] duration-300 hover:shadow-xl motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      <div className="flex items-center justify-between gap-2">
        {post.area ? <AreaChip area={post.area} /> : <span />}
        {post.date && <span className="text-xs font-medium text-slate-500">{post.date}</span>}
      </div>
      <h3 className="text-base font-semibold leading-snug text-slate-900">{post.title}</h3>
      {post.summary && <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">{post.summary}</p>}
      <span className={`mt-auto inline-flex items-center gap-1 text-xs font-semibold ${post.area ? AREAS[post.area].text : "text-sky-700"}`}>
        Read on the blog <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}

function SectionHeading({
  id,
  icon: Icon,
  title,
  blurb,
  count,
  accent,
}: {
  id?: string;
  icon: IconType;
  title: string;
  blurb?: string;
  count?: number;
  accent: string;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-white ${accent}`}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <div>
          <h2 id={id} className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
            {title}
          </h2>
          {blurb && <p className="mt-0.5 text-sm text-slate-600">{blurb}</p>}
        </div>
      </div>
      {count !== undefined && (
        <span className="hidden shrink-0 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-white sm:inline">
          {count} {count === 1 ? "project" : "projects"}
        </span>
      )}
    </div>
  );
}

export default function ProjectsShowcase() {
  const reduced = useReducedMotion() ?? false;
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [openSourceOnly, setOpenSourceOnly] = useState(false);

  const counts = useMemo(() => {
    const c = { all: projectsData.length } as Record<Filter, number>;
    for (const area of AREA_ORDER) c[area] = projectsData.filter((p) => p.area === area).length;
    return c;
  }, []);

  const stats = useMemo(
    () => [
      { value: String(projectsData.length), label: "Projects" },
      { value: String(projectsData.filter((p) => isRepoLink(p.link)).length), label: "Public repos" },
      { value: String(AREA_ORDER.length), label: "Areas" },
      { value: String(earliestYear(projectsData) ?? ""), label: "Building since" },
    ],
    []
  );

  const featured = useMemo(() => projectsData.filter((p) => p.featured).slice(0, 4), []);

  const trimmed = query.trim();
  const visible = useMemo(
    () =>
      projectsData.filter(
        (p) => (filter === "all" || p.area === filter) && (!openSourceOnly || isRepoLink(p.link)) && matches(p, trimmed)
      ),
    [filter, openSourceOnly, trimmed]
  );

  const browsing = filter === "all" && !openSourceOnly && trimmed === "";
  const posts = filter === "all" ? blogPosts : blogPosts.filter((p) => p.area === filter);

  const tabs: { key: Filter; label: string; icon: IconType }[] = [
    { key: "all", label: "All", icon: LayoutGrid },
    ...AREA_ORDER.map((a) => ({ key: a, label: AREAS[a].label, icon: AREAS[a].icon })),
  ];

  const fadeIn = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  const clearFilters = () => {
    setFilter("all");
    setQuery("");
    setOpenSourceOnly(false);
  };

  return (
    <main className="relative min-h-screen w-full">
      <LavaLampBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 md:px-10 md:pt-24">
        {/* Navigation */}
        <motion.div
          {...(reduced
            ? {}
            : { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6 } })}
          className="fixed left-4 top-4 z-50 md:left-10 md:top-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/75 px-4 py-2 font-medium text-slate-700 shadow-md backdrop-blur-md transition-colors hover:text-sky-700 hover:shadow-lg md:px-5 md:py-2.5"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back</span>
          </Link>
        </motion.div>

        {/* Hero */}
        <motion.header {...fadeIn(0.1)} className="mb-10 md:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 ring-1 ring-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Projects
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl md:text-7xl">
            From production clusters{" "}
            <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
              down to the bare metal.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            Cloud platforms, firmware, circuit boards, AI at the edge and the apps around them. Pick an area, search
            for a stack, or start with the featured work.
          </p>
          <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/65 px-4 py-3 ring-1 ring-white/80 backdrop-blur-md">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{s.label}</dt>
                <dd className="mt-0.5 text-2xl font-semibold tabular-nums tracking-tight text-slate-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        </motion.header>

        {/* Filter bar */}
        <motion.div {...fadeIn(0.2)} className="sticky top-3 z-40 mb-10 md:top-4">
          <div className="flex flex-col gap-2 rounded-2xl bg-white/75 p-2 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)] ring-1 ring-white/80 backdrop-blur-xl lg:flex-row lg:items-center">
            <div
              role="toolbar"
              aria-label="Filter projects by area"
              className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map(({ key, label, icon: Icon }) => {
                const active = filter === key;
                const activeClass = key === "all" ? "bg-slate-900 text-white shadow-slate-900/25" : AREAS[key].tabActive;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    aria-pressed={active}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      active ? `${activeClass} shadow-md` : "text-slate-600 hover:bg-white hover:text-slate-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                    <span
                      className={`rounded-md px-1.5 text-[11px] font-semibold tabular-nums ${
                        active ? "bg-white/20 text-white" : "bg-slate-900/[0.05] text-slate-500"
                      }`}
                    >
                      {counts[key]}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 lg:ml-auto">
              <label className="relative flex-1 lg:w-64 lg:flex-none">
                <span className="sr-only">Search projects</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Rust, ESP32, AKS…"
                  className="w-full rounded-xl bg-white/90 py-2 pl-9 pr-8 text-sm text-slate-800 ring-1 ring-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </label>
              <button
                type="button"
                onClick={() => setOpenSourceOnly((v) => !v)}
                aria-pressed={openSourceOnly}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  openSourceOnly
                    ? "bg-slate-900 text-white ring-slate-900"
                    : "bg-white/90 text-slate-600 ring-slate-200 hover:text-slate-900"
                }`}
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">Open source</span>
                <span className="sr-only sm:hidden">Open source only</span>
              </button>
            </div>
          </div>
        </motion.div>

        {browsing ? (
          <>
            {featured.length > 0 && (
              <section aria-labelledby="featured-heading" className="mb-16">
                <h2 id="featured-heading" className="sr-only">
                  Featured projects
                </h2>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                  {featured.map((p, i) => (
                    <FeaturedCard
                      key={p.title}
                      project={p}
                      index={i}
                      reduced={reduced}
                      variant={i === 0 ? "hero" : i === 3 ? "wide" : "tile"}
                    />
                  ))}
                </div>
              </section>
            )}

            {AREA_ORDER.map((area) => {
              const items = projectsData.filter((p) => p.area === area && !p.featured);
              if (items.length === 0) return null;
              const meta = AREAS[area];
              return (
                <section key={area} id={`area-${area}`} aria-labelledby={`area-${area}-heading`} className="mb-16 scroll-mt-28">
                  <SectionHeading
                    id={`area-${area}-heading`}
                    icon={meta.icon}
                    title={meta.label}
                    blurb={meta.blurb}
                    count={items.length}
                    accent={meta.text}
                  />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((p, i) => (
                      <ProjectCard key={p.title} project={p} index={i} reduced={reduced} />
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        ) : (
          <section aria-label="Filtered projects" className="mb-16">
            <p aria-live="polite" className="mb-5 text-sm text-slate-600">
              Showing <span className="font-semibold text-slate-900">{visible.length}</span> of {projectsData.length}{" "}
              projects
              {filter !== "all" && (
                <>
                  {" "}in <span className={`font-semibold ${AREAS[filter].text}`}>{AREAS[filter].label}</span>
                </>
              )}
              {openSourceOnly && " with public source"}
              {trimmed && (
                <>
                  {" "}matching <span className="font-semibold text-slate-900">&ldquo;{trimmed}&rdquo;</span>
                </>
              )}
              .
            </p>
            {visible.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((p, i) => (
                  <ProjectCard key={p.title} project={p} index={i} reduced={reduced} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-white/70 p-10 text-center ring-1 ring-white/80 backdrop-blur-xl">
                <p className="text-base font-semibold text-slate-800">Nothing matches that yet.</p>
                <p className="mt-1 text-sm text-slate-600">Try another stack or clear the filters.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        )}

        {/* Writing */}
        <section aria-labelledby="writing-heading" className="mb-8">
          <SectionHeading
            id="writing-heading"
            icon={BookOpen}
            title="Writing"
            blurb="Notes and write-ups on the work above."
            accent="text-slate-700"
          />
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.url} post={post} />
              ))}
            </div>
          ) : (
            <a
              href={blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-3xl bg-white/75 p-6 ring-1 ring-white/80 backdrop-blur-xl transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div>
                <p className="text-base font-semibold text-slate-900">Read the blog</p>
                <p className="mt-0.5 text-sm text-slate-600">Build logs, how-tos and the occasional deep dive.</p>
              </div>
              <ExternalLink className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-slate-700" />
            </a>
          )}
        </section>
      </div>
    </main>
  );
}

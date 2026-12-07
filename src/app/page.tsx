import { AppWindow, ArrowRight, ChartColumn, Globe, Palette, Download, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { mediaUrl } from "@/lib/media";
import { getPublicContent } from "@/lib/store";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ContactForm } from "@/components/ContactForm";
import type { Experience } from "@/lib/types";
import { ProjectExplorer } from "@/components/ProjectExplorer";

const nav = [
  ["Services", "#services"],
  ["Work", "#projects"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const services = [
  [Globe, "Business and organisation websites", "A clear, fast site that tells people what you do and how to reach you."],
  [AppWindow, "Web apps", "Online sign-ups, voting, bookings, marketplaces and dashboards."],
  [ChartColumn, "Data reports", "Your records turned into charts and answers you can act on."],
  [Palette, "Graphic design", "Flyers, social posts and brand assets."],
] as const;

export default async function Home() {
  const { profile, skills, experience, leadership, projects } =
    await getPublicContent();
  const photo = mediaUrl(profile.photo);
  const ordered = [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.alias || undefined,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: profile.location },
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    knowsAbout: skills.flatMap((g) => g.items),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/80 backdrop-blur">
        <nav className="container-x flex h-16 items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-sm"
            aria-label={`${profile.name}, home`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <span className="hidden sm:inline">
              {profile.name.split(" ").slice(0, 2).join(" ")}
            </span>
          </a>
          <div className="flex items-center gap-3 text-[13px] text-muted sm:gap-5 sm:text-sm">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-ink">
                {label}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="container-x relative py-24 sm:py-32">
          <div className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <p className="eyebrow">{profile.availability}</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Hi, I&apos;m {profile.name.split(" ")[1] ?? profile.name}
                {profile.alias ? <>, aka <span className="text-accent">{profile.alias}</span></> : null}.{" "}
                <span className="mt-3 block text-2xl leading-snug text-muted sm:text-3xl lg:text-4xl">
                  {profile.title.replace(/-/g, "\u2011")}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-muted">
                {profile.tagline}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">
                  Start a project <ArrowRight size={16} aria-hidden />
                </a>
                <a href="#projects" className="btn-ghost">
                  See my work
                </a>
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    className="btn-ghost"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download size={16} aria-hidden /> Download CV
                  </a>
                )}
              </div>
              <div className="mt-10 flex gap-5 font-mono text-sm text-muted">
                {profile.github && (
                  <a
                    className="inline-flex items-center gap-1.5 hover:text-accent"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubIcon size={15} /> GitHub
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    className="inline-flex items-center gap-1.5 hover:text-accent"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <LinkedInIcon size={15} /> LinkedIn
                  </a>
                )}
                <a
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={15} aria-hidden /> Email
                </a>
              </div>
            </div>
            {photo && (
              <div className="relative shrink-0 self-start md:self-center">
                <div
                  className="absolute -inset-2 rounded-full bg-gradient-to-br from-accent/40 to-transparent blur-md"
                  aria-hidden
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt={`Portrait of ${profile.name}`}
                  width={288}
                  height={288}
                  className="relative h-36 w-36 rounded-full border-2 border-accent/60 object-cover sm:h-52 sm:w-52 md:h-72 md:w-72"
                />
              </div>
            )}
          </div>
        </section>

        <section id="services" className="container-x scroll-mt-20 py-16">
          <h2 className="h2">How I can help</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map(([Icon, name, text]) => (
              <a key={name} href="#contact" className="card p-6 transition hover:border-accent">
                <Icon className="text-accent" aria-hidden />
                <h3 className="mt-3 font-semibold">{name}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Work */}
        <section id="projects" className="container-x scroll-mt-20 py-16">
          <h2 className="h2">Recent work</h2>
          <ProjectExplorer projects={ordered} />
        </section>

        <section id="about" className="container-x scroll-mt-20 py-16">
                    <div className="mt-2 grid gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="h2">About me</h2>
              <p className="mt-5 leading-relaxed text-muted whitespace-pre-line">
                {profile.about}
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={15} aria-hidden /> {profile.location}
              </p>
            </div>
            <details className="h-fit">
              <summary className="cursor-pointer font-semibold">Tools I use</summary>
              <div className="mt-4 grid gap-4">
              {skills.map((s) => (
                <div key={s.group} className="card p-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-2">
                    {s.group}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <span key={i} className="chip text-ink">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              </div>
            </details>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="container-x scroll-mt-20 py-16">
                    <h2 className="h2">Experience</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <Timeline title="Work" items={experience} />
            <Timeline title="Leadership" items={leadership} />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container-x scroll-mt-20 py-16">
                    <h2 className="h2">Tell me about your project</h2>
          <p className="mt-4 max-w-xl text-muted">
            Say what you need and when you need it. Your message comes straight
            to my inbox.
          </p>
          <div className="mt-8 max-w-2xl">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <p>© {profile.name}</p>
          <a href="#top" className="hover:text-ink">Back to top</a>
        </div>
      </footer>
    </>
  );
}

function Timeline({ title, items }: { title: string; items: Experience[] }) {
  return (
    <div>
      <h3 className="font-mono text-sm uppercase tracking-widest text-muted">
        {title}
      </h3>
      <ol className="mt-5 grid gap-6 border-l border-line pl-6">
        {items.map((e, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
            <p className="font-semibold">
              {e.role} <span className="text-muted">· {e.org}</span>
            </p>
            <p className="font-mono text-xs text-muted">{e.period}</p>
            <ul className="mt-2 grid gap-1 text-sm text-muted">
              {e.points.map((pt, j) => (
                <li key={j}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

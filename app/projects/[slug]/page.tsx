import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldAlert } from "lucide-react";
import { SidebarNav } from "@/components/SidebarNav";
import { MediaSlot } from "@/components/MediaSlot";
import { EngineeringDiagram } from "@/components/EngineeringVisuals";
import { Footer } from "@/components/Footer";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { publicAssetExists } from "@/lib/media";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Kishore V S`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < PROJECTS.length - 1
      ? PROJECTS[currentIdx + 1]
      : null;

  const imageAvailable = publicAssetExists(project.imageSlot.src);

  return (
    <div className="min-h-screen bg-[#0B0D0B] text-[#F4F4EF]">
      <SidebarNav />

      <main className="pt-20 pb-20 lg:pt-14">
        <article className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
          {/* Top Return Navigation */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#292F29] pb-5">
            <Link
              href="/#projects"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A5AAA2] transition-colors hover:text-[#F4F4EF]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#617B61]" aria-hidden="true" />
              Back to Projects
            </Link>

            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#617B61]">
              {project.index} · {project.year}
            </span>
          </div>

          {/* Header */}
          <header className="mb-10">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="border border-[#617B61] bg-[#314A37]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#F4F4EF]">
                {project.statusLabel}
              </span>
              <span className="border border-[#292F29] bg-[#121512] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5AAA2]">
                {project.category}
              </span>
            </div>

            <h1 className="font-serif text-4xl leading-tight font-normal text-[#F4F4EF] sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A5AAA2] sm:text-lg">
              {project.shortDescription}
            </p>

            {(project.repoUrl || project.publicationUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.publicationUrl && (
                  <a
                    href={project.publicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 border border-[#617B61] bg-[#314A37]/35 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F4EF] transition-colors hover:bg-[#314A37]/65"
                  >
                    Read IEEE Publication
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 border border-[#292F29] bg-[#121512] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F4EF] transition-colors hover:border-[#617B61]"
                  >
                    Inspect GitHub Repository
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          {/* Visual / Photo Slot */}
          <div className="mb-10 border border-[#292F29] bg-[#121512] p-3">
            <MediaSlot
              src={project.imageSlot.src}
              alt={project.imageSlot.alt}
              available={imageAvailable}
              slotLabel={project.imageSlot.slotLabel}
              slotHint={project.imageSlot.slotHint}
              aspectClass="aspect-[16/9]"
              variant="technical"
              fallbackDiagram={project.diagramKind}
              priority
            />
          </div>

          {/* Metrics Grid */}
          {project.metrics && (
            <section aria-label="Technical Parameters" className="mb-10">
              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-[#292F29] bg-[#121512] p-4"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#617B61]">
                      {metric.label}
                    </dt>
                    <dd className="mt-1.5 font-mono text-sm text-[#F4F4EF]">
                      {metric.value}
                    </dd>
                    {metric.note && (
                      <p className="mt-1 text-[11px] text-[#A5AAA2]">
                        {metric.note}
                      </p>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Interactive Technical Schematic (when applicable) */}
          {project.diagramKind !== "none" && (
            <section aria-label="Interactive Engineering Schematic" className="mb-10">
              <EngineeringDiagram kind={project.diagramKind} />
            </section>
          )}

          {/* Additional Hardware / Bench Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <section aria-label="Prototype Documentation Gallery" className="mb-10">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                Hardware &amp; Bench Documentation
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {project.gallery.map((photo) => (
                  <MediaSlot
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    available={publicAssetExists(photo.src)}
                    slotLabel="Hardware Photo"
                    slotHint={photo.caption}
                    aspectClass="aspect-[4/3]"
                    variant="technical"
                    caption={photo.caption}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Overview & Architecture */}
          <div className="grid gap-8 border-t border-[#292F29] pt-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="space-y-8">
              <section>
                <h2 className="font-serif text-2xl text-[#F4F4EF]">
                  Engineering Overview
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A5AAA2]">
                  {project.fullOverview}
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl text-[#F4F4EF]">
                  Design &amp; Implementation Notes
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A5AAA2]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#617B61]"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6">
              {/* Verification & Scope Boundary */}
              <div className="border border-[#617B61]/60 bg-[#121512] p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Verification &amp; Scope Boundary
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A5AAA2]">
                  {project.validationBoundary}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="border border-[#292F29] bg-[#121512] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                  Technical Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#F4F4EF]/90"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#617B61]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="border border-[#292F29] bg-[#121512] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                  Tools &amp; Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#292F29] bg-[#0B0D0B] px-2.5 py-1 font-mono text-[11px] text-[#A5AAA2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Prev / Next Project Navigation */}
          <nav
            aria-label="Adjacent projects"
            className="mt-16 grid gap-4 border-t border-[#292F29] pt-8 sm:grid-cols-2"
          >
            <div>
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="group flex h-full flex-col justify-between border border-[#292F29] bg-[#121512] p-5 transition-colors hover:border-[#617B61]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AAA2]">
                    <ArrowLeft className="h-3 w-3 text-[#617B61]" />
                    Previous Project
                  </span>
                  <span className="mt-2 font-serif text-xl text-[#F4F4EF] group-hover:text-[#A5AAA2]">
                    {prevProject.title}
                  </span>
                </Link>
              )}
            </div>

            <div>
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex h-full flex-col justify-between border border-[#292F29] bg-[#121512] p-5 text-right transition-colors hover:border-[#617B61]"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AAA2]">
                    Next Project
                    <ArrowRight className="h-3 w-3 text-[#617B61]" />
                  </span>
                  <span className="mt-2 font-serif text-xl text-[#F4F4EF] group-hover:text-[#A5AAA2]">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  );
}

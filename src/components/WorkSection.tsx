import Image from "next/image";
import { projects } from "@/lib/data";

export default function WorkSection() {
  return (
    <section className="relative pt-24 border-t border-divider" id="work">
      <span className="absolute top-8 left-0 bg-number">01</span>

      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-14 items-end border-b border-divider pb-8">
        <h2 className="col-span-12 md:col-span-6 text-3xl md:text-4xl font-black uppercase tracking-tight relative z-10">
          Selected Project
        </h2>
        <p className="col-span-12 md:col-span-4 text-xs uppercase tracking-[0.24em] text-slate-300/60">
          Curated builds in autonomous systems, AI products, and full-stack engineering.
        </p>
        <span className="col-span-12 md:col-span-2 md:text-right text-[10px] font-bold tracking-[0.26em] uppercase opacity-40">
          Portfolio 2025
        </span>
      </div>

      <div className="space-y-10">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="border border-divider bg-neutral-dark/20"
          >
            <ProjectCard project={project} />
            <div className="grid grid-cols-12 gap-6 px-5 py-6 md:px-8 md:py-8 border-t border-divider">
              <div className="col-span-12 lg:col-span-8">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-slate-300/50">
                    {String(project.id).padStart(2, "0")}
                  </span>
                  <span className="h-px w-12 bg-divider" />
                  <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-slate-300/50">
                    Selected Project
                  </span>
                </div>
                <h3 className="font-black uppercase tracking-tight leading-tight text-2xl md:text-3xl">
                  {project.title}
                </h3>
                <p className="opacity-65 text-sm md:text-base mt-3 leading-relaxed max-w-3xl">
                  {project.subtitle}
                </p>
              </div>

              <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
                <div className="flex gap-2 flex-wrap lg:justify-end">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <div className="aspect-[16/9] bg-neutral-dark group overflow-hidden relative">
      <Image
        src={project.image}
        alt={project.alt}
        fill
        className="object-cover opacity-85 group-hover:opacity-100 transition duration-500 group-hover:scale-[1.02]"
        sizes="(max-width: 1024px) 100vw, 60vw"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-background-dark/20 to-transparent opacity-100" />
      <div className="absolute bottom-4 left-4 border border-divider bg-background-dark/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-200">
        Project {String(project.id).padStart(2, "0")}
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 border border-divider text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300/80">
      {children}
    </span>
  );
}

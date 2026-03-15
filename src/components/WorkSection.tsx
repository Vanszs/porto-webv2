import Image from "next/image";
import { projects } from "@/lib/data";

export default function WorkSection() {
  const projectLayouts = [
    "col-span-12 lg:col-span-7",
    "col-span-12 lg:col-span-5 lg:mt-20",
    "col-span-12 lg:col-span-8 lg:-mt-10",
  ];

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

      <div className="grid grid-cols-12 gap-x-10 gap-y-14">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`${projectLayouts[index] ?? "col-span-12 lg:col-span-6"} space-y-5`}
          >
            <ProjectCard project={project} />
            <div className="border-t border-divider pt-5">
              <div className="flex items-start justify-between gap-6">
                <h3
                  className={`font-black uppercase tracking-tight leading-tight ${
                    index === 2 ? "text-xl" : "text-2xl"
                  }`}
                >
                  {project.title}
                </h3>
                <span className="shrink-0 text-[10px] font-bold tracking-[0.2em] uppercase text-slate-300/50">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>
              <p className="opacity-60 text-sm mt-2 leading-relaxed max-w-2xl">{project.subtitle}</p>
              <div className="flex gap-2 flex-wrap mt-4">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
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
    <div
      className={`${project.ratio} bg-neutral-dark border border-divider group overflow-hidden relative`}
    >
      <Image
        src={project.image}
        alt={project.alt}
        fill
        className="object-cover opacity-85 group-hover:opacity-100 transition duration-500"
        sizes="(max-width: 1024px) 100vw, 60vw"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-background-dark/20 to-transparent opacity-100" />
      <div className="absolute top-4 left-4 border border-divider bg-background-dark/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-200">
        Selected Project
      </div>
      <div className="absolute bottom-4 right-4 border border-primary/70 bg-background-dark/85 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        View Project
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

import Image from "next/image";
import { projects } from "@/lib/data";

export default function WorkSection() {
  const projectLayouts = [
    "col-span-12 lg:col-span-7 space-y-6",
    "col-span-12 lg:col-span-5 space-y-6 lg:mt-24",
    "col-span-12 lg:col-span-8 space-y-6 -mt-0 lg:-mt-12",
  ];

  return (
    <section className="relative pt-24 border-t border-divider" id="work">
      <span className="absolute top-8 left-0 bg-number">01</span>

      {/* Section header */}
      <div className="flex items-center justify-between mb-16">
        <h2 className="text-3xl font-black uppercase tracking-tighter relative z-10">
          Selected Work
        </h2>
        <div className="h-[1px] flex-grow mx-8 bg-divider" />
        <span className="text-xs font-bold tracking-widest uppercase opacity-40">
          Portfolio 2025
        </span>
      </div>

      <div className="grid grid-cols-12 gap-12">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={projectLayouts[index] ?? "col-span-12 lg:col-span-6 space-y-6"}
          >
            <ProjectCard project={project} />
            <div className="flex justify-between items-start gap-6">
              <div>
                <h3
                  className={`font-bold uppercase tracking-tight ${
                    index === 2 ? "text-xl" : "text-2xl"
                  }`}
                >
                  {project.title}
                </h3>
                <p className="opacity-50 text-sm mt-1">{project.subtitle}</p>
              </div>
              <div className="flex gap-2 flex-wrap justify-end">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          </div>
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
      className={`${project.ratio} bg-neutral-dark border border-divider group cursor-crosshair overflow-hidden relative`}
    >
      <Image
        src={project.image}
        alt={project.alt}
        fill
        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        sizes="(max-width: 1024px) 100vw, 60vw"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <span className="bg-background-dark text-white px-6 py-3 text-xs font-bold uppercase tracking-widest border border-primary">
          View Project
        </span>
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 border border-divider text-[10px] font-bold uppercase">
      {children}
    </span>
  );
}

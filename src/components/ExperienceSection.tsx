import { experiences } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section
      className="relative pt-40 border-t border-divider mt-24"
      id="experience"
    >
      <span className="absolute top-8 left-0 bg-number">02</span>

      <div className="flex items-center justify-between mb-24">
        <h2 className="text-3xl font-black uppercase tracking-tighter relative z-10">
          Experience
        </h2>
        <div className="h-[1px] flex-grow mx-8 bg-divider" />
        <span className="text-xs font-bold tracking-widest uppercase opacity-40">
          Career Timeline
        </span>
      </div>

      {/* Timeline */}
      <div className="grid grid-cols-12 gap-12 border-l border-divider ml-4">
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={`col-span-12 grid grid-cols-12 relative pl-12 group ${
              i < experiences.length - 1 ? "pb-20" : ""
            }`}
          >
            {/* Dot */}
            <div
              className={`absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full transition-all ${
                exp.active
                  ? "bg-primary group-hover:scale-150"
                  : "bg-divider group-hover:bg-primary"
              }`}
            />

            {/* Year */}
            <div className="col-span-12 lg:col-span-2 mb-2 lg:mb-0">
              <span
                className={`text-xl font-black ${
                  exp.active ? "text-primary" : "opacity-40"
                }`}
              >
                {exp.period}
              </span>
            </div>

            {/* Content */}
            <div className="col-span-12 lg:col-span-6">
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">
                {exp.title}
              </h3>
              <p className="opacity-60 leading-relaxed font-light text-lg">
                {exp.description}
              </p>
            </div>

            {/* Company */}
            <div className="col-span-12 lg:col-span-4 lg:text-right mt-2 lg:mt-0">
              <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-40">
                {exp.company}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

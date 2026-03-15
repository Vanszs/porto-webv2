import { experiences } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section
      className="relative pt-32 border-t border-divider mt-24"
      id="experience"
    >
      <span className="absolute top-8 left-0 bg-number">02</span>

      <div className="grid grid-cols-12 gap-6 mb-12 items-end border-b border-divider pb-8">
        <h2 className="col-span-12 md:col-span-5 text-3xl md:text-4xl font-black uppercase tracking-tight relative z-10">
          Experience
        </h2>
        <p className="col-span-12 md:col-span-5 text-xs uppercase tracking-[0.24em] text-slate-300/60">
          Multi-domain timeline across AI, autonomous systems, full-stack, blockchain, and community operations.
        </p>
        <span className="col-span-12 md:col-span-2 md:text-right text-[10px] font-bold tracking-[0.24em] uppercase opacity-40">
          Career Timeline
        </span>
      </div>

      <div className="border-y border-divider">
        {experiences.map((exp, i) => (
          <article
            key={i}
            className="grid grid-cols-12 gap-x-6 gap-y-3 px-5 py-6 md:px-8 md:py-7 border-b border-divider last:border-b-0"
          >
            <div className="col-span-12 md:col-span-3 lg:col-span-2">
              <span
                className={`text-sm md:text-base font-black uppercase tracking-[0.08em] ${
                  exp.active ? "text-primary" : "opacity-40"
                }`}
              >
                {exp.period}
              </span>
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-7">
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight leading-tight">
                {exp.title}
              </h3>
              <p className="opacity-65 leading-relaxed text-sm md:text-base mt-2">
                {exp.description}
              </p>
            </div>

            <div className="col-span-12 md:col-span-3 lg:col-span-3 md:text-right flex md:block items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-50">
                {exp.company}
              </span>
              {exp.active && (
                <span className="inline-flex border border-primary/70 text-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Active
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

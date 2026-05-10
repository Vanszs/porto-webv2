import { experiences } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 border-b border-black/5">
      <div className="space-y-12">
        <h3 className="text-xl font-medium text-black">Experience</h3>
        
        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-4 md:gap-8">
              <div className="text-sm text-neutral-400 font-medium pt-1">
                {exp.period}
              </div>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <h4 className="text-base font-medium text-black">{exp.title}</h4>
                  <span className="hidden sm:inline text-neutral-300">—</span>
                  <span className="text-sm text-neutral-500">{exp.company}</span>
                </div>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
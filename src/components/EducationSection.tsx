import { education } from "@/lib/data";

export default function EducationSection() {
  return (
    <section id="education" className="py-24">
      <div className="space-y-12">
        <h3 className="text-xl font-medium text-black">Education</h3>
        
        <div className="space-y-10">
          {education.map((edu, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-4 md:gap-8">
              <div className="text-sm text-neutral-400 font-medium pt-1">
                {edu.period}
              </div>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <h4 className="text-base font-medium text-black">{edu.degree}</h4>
                  <span className="hidden sm:inline text-neutral-300">—</span>
                  <span className="text-sm text-neutral-500">{edu.institution}</span>
                </div>
                <div className="text-sm font-medium text-black">
                  Focus: {edu.focus}
                </div>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {edu.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
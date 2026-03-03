import { certifications, education, publications } from "@/lib/data";

export default function EducationSection() {
  return (
    <div className="grid grid-cols-12 gap-12 mt-40" id="education">
      {/* Certifications */}
      <section className="col-span-12 lg:col-span-6 relative pt-24 border-t border-divider">
        <span className="absolute top-8 left-0 bg-number">04</span>
        <h2 className="text-xl font-black uppercase tracking-widest mb-12 relative z-10">
          Certifications & Publications
        </h2>

        <ul className="space-y-8">
          {certifications.map((cert) => (
            <li
              key={cert.title}
              className="group flex justify-between items-end border-b border-divider pb-4 hover:border-primary transition-colors"
            >
              <div>
                <h4 className="font-bold uppercase tracking-tight">{cert.title}</h4>
                <p className="text-xs opacity-40 uppercase tracking-widest mt-1">
                  {cert.issuer}
                </p>
              </div>
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity text-xl">
                ↗
              </span>
            </li>
          ))}

          <p className="text-xs font-black uppercase tracking-widest text-primary mt-8 mb-4 opacity-70">
            Publications
          </p>
          {publications.map((pub) => (
            <li
              key={pub.title}
              className="group flex justify-between items-start border-b border-divider pb-4 hover:border-primary transition-colors"
            >
              <div>
                <h4 className="font-bold uppercase tracking-tight text-sm leading-snug">
                  {pub.title}
                </h4>
                <p className="text-xs opacity-40 uppercase tracking-widest mt-1">
                  {pub.type}
                </p>
              </div>
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity text-xl ml-4 flex-shrink-0">
                ↗
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section className="col-span-12 lg:col-span-6 relative pt-24 border-t border-divider">
        <span className="absolute top-8 left-0 bg-number" style={{ left: "auto", right: 0 }} />
        <h2 className="text-xl font-black uppercase tracking-widest mb-12 relative z-10">
          Education
        </h2>

        <div className="space-y-12">
          {education.map((edu) => (
            <div key={edu.institution}>
              <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">
                {edu.period}
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tighter">
                {edu.degree}
              </h3>
              <p className="opacity-50 mt-1 uppercase text-sm tracking-widest">
                {edu.institution}
              </p>
              <p className="mt-4 text-sm opacity-60 leading-relaxed font-light border-l-2 border-primary/20 pl-4">
                {edu.focus} · {edu.note}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

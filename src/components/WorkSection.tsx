import { projects } from "@/lib/data";

export default function WorkSection() {
  return (
    <section id="work" className="py-24 border-b border-black/5">
      <div className="space-y-12">
        <h3 className="text-xl font-medium text-black">Work</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col gap-4 rounded-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100 border border-black/5">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-400 font-medium">
                    {project.title}
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <h4 className="text-base font-medium text-black">
                  {project.title}
                </h4>
                <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                  {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
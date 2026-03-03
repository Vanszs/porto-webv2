import { techStack } from "@/lib/data";

export default function StackSection() {
  return (
    <section
      className="relative pt-40 border-t border-divider mt-40"
      id="stack"
    >
      <span className="absolute top-8 left-0 bg-number">03</span>

      <div className="flex items-center justify-between mb-24">
        <h2 className="text-3xl font-black uppercase tracking-tighter relative z-10">
          Tech Stack
        </h2>
        <div className="h-[1px] flex-grow mx-8 bg-divider" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        {techStack.map((col) => (
          <div key={col.category} className="col-span-12 sm:col-span-6 lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-8">
              {col.category}
            </h4>
            <div className="space-y-2 text-xl font-medium tracking-tight opacity-70">
              {col.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Decorative SVG */}
      <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none translate-y-1/2">
        <svg
          className="text-primary fill-none stroke-current stroke-[0.1]"
          width="400"
          height="400"
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="40" />
          <rect x="20" y="20" width="60" height="60" />
          <line x1="0" y1="0" x2="100" y2="100" />
          <line x1="100" y1="0" x2="0" y2="100" />
          <circle cx="50" cy="50" r="20" />
        </svg>
      </div>
    </section>
  );
}

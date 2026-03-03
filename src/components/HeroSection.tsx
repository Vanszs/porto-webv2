import Image from "next/image";
import { profile } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="grid grid-cols-12 gap-8 min-h-[calc(100svh-5rem)] pt-16 pb-12 items-end">
      {/* Left: Text */}
      <div className="col-span-12 lg:col-span-8">
        <p className="text-primary font-bold tracking-[0.3em] uppercase mb-8 text-sm">
          Surabaya, East Java — Engineering
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase mb-12">
          Full-Stack &amp; <br />
          Machine Learning <br />
          Engineer
        </h1>
        <p className="max-w-xl text-xl opacity-60 leading-relaxed font-light">
          {profile.summary}
        </p>
        <div className="flex gap-4 mt-10">
          <a
            href="#work"
            className="border border-primary text-primary px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
          >
            View Work
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-divider px-6 py-3 text-xs font-bold uppercase tracking-widest hover:border-primary transition-all opacity-70 hover:opacity-100"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-divider px-6 py-3 text-xs font-bold uppercase tracking-widest hover:border-primary transition-all opacity-70 hover:opacity-100"
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Right: Photo card */}
      <div className="col-span-12 lg:col-span-4 relative">
        <div className="aspect-[3/4] bg-neutral-dark border border-divider overflow-hidden group relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOgST-1BsYTjqTgmJ4ShSiO2D6h2lQ7Vf9Nh3yvCRP3C-CcZlvijp5Ulf2kaZtBpz5SNTApWKs9t3XmGroZnUoiXQn7BRYnK1qqL5d42fDroZ2t2Wku2ggh_KgCUOWOSqsHA46JDCE8INUwHq1f8t3C5HJw4GyQ-OGN5mnnEwvBp7YiZkWHcI_-Tjk_jWtgkwPWGK96X5CFtnVx_FygN4oZLbhSwdhw3YBFF6qoYHY8xulWRZODFTu8sjvOlNyj8EpVbqLBTQue636"
            alt="Bevantyo Satria — ML & Full-Stack Engineer"
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        </div>
        {/* Corner accent */}
        <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r border-b border-primary/40 pointer-events-none" />
      </div>

      {/* Stats bar */}
      <div className="col-span-12 mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-divider pt-8">
        {[
          { value: "3+", label: "Years Experience" },
          { value: "99%+", label: "Collision Avoidance Accuracy" },
          { value: "4.85/5", label: "Govt. Project Rating" },
          { value: "3", label: "Peer-Reviewed Papers" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-black text-primary">{stat.value}</p>
            <p className="text-xs uppercase tracking-widest opacity-40 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

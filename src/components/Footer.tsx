import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-divider bg-neutral-dark pt-12 pb-6">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="grid grid-cols-12 gap-8 items-start mb-10">
          {/* CTA */}
          <div className="col-span-12 lg:col-span-6">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-5">
              Let&apos;s build the <br />
              future of intelligence.
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="text-xl text-primary font-bold hover:underline"
            >
              {profile.email}
            </a>
          </div>

          {/* Links */}
          <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-4">
                Social
              </h4>
              <ul className="space-y-2 text-sm font-medium">
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-primary transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-4">
                Location
              </h4>
              <p className="text-sm font-medium">{profile.location}</p>
              <p className="text-sm font-medium opacity-60">
                Western Indonesia Time (WIB)
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-divider gap-3">
          <p className="text-[10px] uppercase tracking-widest opacity-40">
            © 2026 {profile.shortName}. All rights reserved.
          </p>
          <p className="text-[10px] uppercase tracking-widest opacity-40">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

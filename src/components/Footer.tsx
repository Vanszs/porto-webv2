import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="max-w-[680px] mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} {profile.shortName}. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-medium text-neutral-500 hover:text-black transition-colors"
            >
              Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-500 hover:text-black transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-500 hover:text-black transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
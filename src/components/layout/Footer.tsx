import { profile } from "@/data/profile";
import { ReplayIntroButton } from "@/components/fx/ReplayIntroButton";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-dim sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="font-mono text-xs tracking-wide">Next.js 16 · React 19 · Tailwind CSS 4 · SSG</p>
          <ReplayIntroButton />
        </div>
      </div>
    </footer>
  );
}

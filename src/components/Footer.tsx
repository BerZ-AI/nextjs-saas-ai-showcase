import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#050608] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md border border-indigo-500/35 bg-indigo-500/10 text-indigo-300">
            <Terminal className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-semibold tracking-wider text-zinc-200">
            BERZ//LABS — Full-Stack, AI &amp; Automation Studio
          </span>
        </div>

        <p className="font-mono text-xs text-zinc-500">
          Built with Next.js, TypeScript, Tailwind CSS &amp; Static Edge Export.
        </p>
      </div>
    </footer>
  );
}

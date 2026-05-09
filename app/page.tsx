import { Boxes, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import WizLabChat from "@/components/WizLabChat";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-neutral-950 shadow-lg">
            <Sparkles size={20} />
          </div>
          <div>
            <div className="text-lg font-semibold tracking-tight">WizLab</div>
            <div className="text-xs text-neutral-400">
              A Wiz Group initiative
            </div>
          </div>
        </div>
        <div className="text-sm text-neutral-400">AI Packaging Advisor</div>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-300">
            <Sparkles size={16} />
            AI-powered packaging guidance
          </div>

          <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Smarter packaging starts with a better conversation.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
            Describe your product. WizLab helps you explore suitable packaging
            formats, material directions, finishing options, and sourcing paths
            before you request a quote.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <Boxes className="mb-4 text-neutral-300" size={24} />
              <div className="font-medium">Packaging direction</div>
              <p className="mt-2 text-sm leading-6 text-neutral-400">
                Formats, materials, barrier, zipper, valve, and finish.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <ShieldCheck className="mb-4 text-neutral-300" size={24} />
              <div className="font-medium">Risk-aware answers</div>
              <p className="mt-2 text-sm leading-6 text-neutral-400">
                Early suggestions only. Final specs stay human-reviewed.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <Globe2 className="mb-4 text-neutral-300" size={24} />
              <div className="font-medium">Global sourcing</div>
              <p className="mt-2 text-sm leading-6 text-neutral-400">
                Built for product brands working across markets.
              </p>
            </div>
          </div>
        </div>

        <WizLabChat />
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm text-neutral-500">
        WizLab by Wiz Group · AI-powered packaging and sourcing conversations
      </footer>
    </main>
  );
}
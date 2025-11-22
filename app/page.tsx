import { CanonMorph } from "@/components/CanonMorph";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 text-white">
      <div className="flex w-full max-w-7xl flex-col gap-12 px-6 py-24">
        <header className="flex flex-col gap-4 text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.6em] text-white/40">
            brand alchemy
          </p>
          <h1 className="font-canon text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Canon logo, reimagined as a camera metamorphosis.
          </h1>
          <p className="max-w-2xl text-balance text-lg text-white/60">
            A typographic tribute that dissolves into a sculpted camera silhouette.
            Watch the classic Canon mark bloom into a lens, flash, and chassis in a
            single fluid motion.
          </p>
        </header>

        <CanonMorph />
      </div>
    </main>
  );
}

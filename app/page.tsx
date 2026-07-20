import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,169,77,0.34),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(0,208,255,0.24),_transparent_28%),radial-gradient(circle_at_bottom,_rgba(107,71,255,0.26),_transparent_34%),linear-gradient(135deg,_#04101c_0%,_#0a1c33_48%,_#12284b_100%)] bg-[length:180%_180%] animate-gradient-shift" />
      <div className="absolute -left-24 top-14 h-64 w-64 rounded-full bg-[#ff9f43]/25 blur-3xl animate-float-slow" />
      <div className="absolute right-[-5rem] top-1/3 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl animate-float-medium" />
      <div className="absolute bottom-[-6rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl animate-float-slow" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20 mix-blend-overlay" />

      <header className="relative z-10 flex items-start justify-between p-6 sm:p-8 lg:p-10">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-sm font-medium tracking-[0.28em] uppercase text-white/90 transition-opacity hover:opacity-70"
          aria-label="Canvas + Code home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-[0.65rem] tracking-[0.22em] text-white shadow-[0_0_40px_rgba(255,255,255,0.12)] backdrop-blur-md">
            C+
          </span>
          <span>Canvas + Code</span>
        </Link>

        <a
          href="mailto:contact@canvasandcode.com"
          className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition-transform transition-colors hover:-translate-y-0.5 hover:bg-white/15"
        >
          Contact
        </a>
      </header>

      <section className="relative z-10 flex min-h-[calc(100vh-6.5rem)] items-center px-6 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.45em] text-white/60">
            Motion-led digital identities
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold tracking-[-0.05em] text-white sm:text-7xl lg:text-8xl">
            Shape the screen with color, rhythm, and code.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/72 sm:text-lg">
            A full-screen canvas for expressive interfaces, bold motion, and a
            brand presence that feels alive from the first frame.
          </p>
        </div>
      </section>
    </main>
  );
}

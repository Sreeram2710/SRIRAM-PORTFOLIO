import Navbar from "../components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="flex min-h-screen items-center justify-center px-6">
        <div className="max-w-4xl text-center">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Portfolio 2026
          </p>

         <h1 className="text-5xl font-bold md:text-7xl">
  SRIRAM MADHAMANCHI
</h1>

          <h2 className="mt-6 text-xl text-gray-300 md:text-3xl">
            Software Developer | SDET | QA Automation Engineer
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            I build and test reliable web and mobile applications using modern
            development, automation, and AI-assisted testing technologies.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:bg-cyan-400">
              View Projects
            </button>

            <button className="rounded-lg border border-gray-700 px-6 py-3 font-semibold transition hover:border-cyan-400">
              Download CV
            </button>
          </div>

        </div>
      </section>
      <Navbar />
    </main>
  );
}
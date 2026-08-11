import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            About Me
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Building software with a testing mindset.
          </h2>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-lg leading-8 text-gray-400">
                I am a software developer and QA automation professional focused
                on building reliable web and mobile applications. I enjoy
                working across development, automation testing, and AI-assisted
                software testing.
              </p>

              <p className="mt-6 text-lg leading-8 text-gray-400">
                My portfolio demonstrates not only the applications I build, but
                also how I test them using modern automation tools and
                professional software engineering practices.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">Web</p>

                <p className="mt-2 text-sm text-gray-400">
                  React &amp; .NET Development
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">QA</p>

                <p className="mt-2 text-sm text-gray-400">
                  Automation &amp; Testing
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">AI</p>

                <p className="mt-2 text-sm text-gray-400">
                  AI-Assisted Testing
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">Mobile</p>

                <p className="mt-2 text-sm text-gray-400">
                  Android &amp; React Native
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
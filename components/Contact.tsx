import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-black px-6 py-24"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
              Contact
            </p>

            <h2 className="max-w-3xl text-4xl font-bold md:text-5xl">
              Let&apos;s build reliable software together.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
              I am open to opportunities in software development, SDET, and QA
              automation. Feel free to connect with me or explore my work on
              GitHub.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:YOUR_EMAIL_HERE"
                className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:bg-cyan-400"
              >
                Email Me
              </a>

              <a
                href="YOUR_LINKEDIN_URL"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/Sreeram2710"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
              >
                GitHub
              </a>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-gray-600">
            © 2026 SRIRAM MADHAMANCHI. All rights reserved.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
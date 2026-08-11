import Reveal from "./Reveal";

const projects = [
  {
    title: "AI-Assisted Software Testing Framework",
    description:
      "A research-driven testing project comparing manual testing, Selenium, Playwright, and AI-assisted approaches for web application quality assurance.",
    technologies: [
      "Playwright",
      "Selenium",
      "AI Testing",
      "JavaScript",
      "GitHub",
    ],
    category: "QA Automation & AI",
    github: "#",
    demo: "#",
  },
  {
    title: "SmartCare Patient Portal",
    description:
      "A healthcare web application with Admin, Doctor, and Patient roles, appointment management, medical records, prescriptions, and secure authentication.",
    technologies: [
      "ASP.NET Core",
      "C#",
      "SQL Server",
      "Entity Framework",
      "MSTest",
    ],
    category: "Full Stack Development",
    github: "#",
    demo: "#",
  },
  {
    title: "KiwiCost",
    description:
      "A mobile cost-of-living and personal finance application designed for New Zealand users with multilingual support, authentication, and expense tracking.",
    technologies: [
      "React Native",
      "Expo",
      "Firebase",
      "JavaScript",
      "AsyncStorage",
    ],
    category: "Mobile Development",
    github: "#",
    demo: "#",
  },
  {
    title: "Order Reminder Android App",
    description:
      "An Android reminder application that schedules exact order alerts with notifications, vibration, alarms, and store-specific configuration.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "AlarmManager",
      "Android",
    ],
    category: "Android Development",
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Featured Projects
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Selected work and engineering projects.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-400">
            These projects demonstrate my experience across software
            development, QA automation, mobile applications, and AI-assisted
            testing.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-2xl border border-white/10 bg-black p-7 transition hover:-translate-y-1 hover:border-cyan-400/50"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
                  {project.category}
                </p>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex gap-4">
                  <a
                    href={project.github}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-400"
                  >
                    View Project
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
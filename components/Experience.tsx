import Reveal from "./Reveal";

const experiences = [
  {
    period: "2026",
    title: "Advanced IT Project – AI-Assisted Software Testing",
    organization: "Auckland Institute of Studies",
    description:
      "Research and practical implementation focused on comparing manual testing, Selenium, Playwright, and AI-assisted testing approaches using a real web application.",
    highlights: [
      "Created and automated login test cases",
      "Implemented defect scenarios for testing evidence",
      "Compared testing approaches using measurable KPIs",
      "Worked with Playwright, Selenium, GitHub, and AI-assisted testing",
    ],
  },
  {
    period: "2026",
    title: "IT Internship – Software Development",
    organization: "AIS IT Department",
    description:
      "Worked on modern web development concepts and application architecture while developing practical skills in frontend, backend, databases, and source control.",
    highlights: [
      "React.js frontend development",
      ".NET backend development",
      "SQL database structure review",
      "Git and GitHub workflow",
    ],
  },
  {
    period: "2025–2026",
    title: "Software Development & Automation Projects",
    organization: "Academic and Personal Projects",
    description:
      "Built web and mobile applications while applying software engineering, QA automation, testing, authentication, databases, and deployment practices.",
    highlights: [
      "ASP.NET Core and React applications",
      "Android Kotlin and React Native applications",
      "Selenium and Playwright automation",
      "Firebase, SQL Server, Azure, and CI/CD",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Experience
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My technical journey.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-400">
            A combination of software development, QA automation, research, and
            practical project experience.
          </p>

          <div className="mt-12 space-y-6">
            {experiences.map((experience) => (
              <article
                key={`${experience.period}-${experience.title}`}
                className="grid gap-6 rounded-2xl border border-white/10 bg-black p-7 md:grid-cols-[160px_1fr]"
              >
                <div>
                  <p className="text-lg font-bold text-cyan-400">
                    {experience.period}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {experience.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                    {experience.organization}
                  </p>

                  <p className="mt-4 max-w-3xl leading-7 text-gray-400">
                    {experience.description}
                  </p>

                  <ul className="mt-5 grid gap-3 text-gray-300 md:grid-cols-2">
                    {experience.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
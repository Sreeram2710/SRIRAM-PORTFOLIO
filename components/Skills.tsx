import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "Development",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "C#",
      "ASP.NET Core",
      "Kotlin",
      "SQL",
    ],
  },
  {
    title: "Testing",
    skills: [
      "Selenium",
      "Playwright",
      "TestNG",
      "MSTest",
      "Manual Testing",
      "Regression Testing",
      "API Testing",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Jira",
      "Azure",
      "Firebase",
      "Visual Studio",
      "VS Code",
      "Eclipse",
      "CI/CD",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 bg-black px-6 py-24"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Technical Skills
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technologies I work with.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-2xl font-semibold text-white">
                  {group.title}
                </h3>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-black px-4 py-2 text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a
          href="#home"
          className="text-xl font-bold tracking-wider text-white"
        >
          SRIRAM<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <a className="transition hover:text-cyan-400" href="#home">
            Home
          </a>

          <a className="transition hover:text-cyan-400" href="#about">
            About
          </a>

          <a className="transition hover:text-cyan-400" href="#projects">
            Projects
          </a>

          <a className="transition hover:text-cyan-400" href="#skills">
            Skills
          </a>

          <a className="transition hover:text-cyan-400" href="#experience">
            Experience
          </a>

          <a className="transition hover:text-cyan-400" href="#contact">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-lg border border-cyan-400 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
        >
          Hire Me
        </a>

      </div>
    </nav>
  );
}
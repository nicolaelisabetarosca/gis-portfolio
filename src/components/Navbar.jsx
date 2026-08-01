function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-[1700px] mx-auto px-12 h-20 flex items-center justify-between">

        <a
          href="#"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          Nicola Rosca
        </a>

        <nav>
          <ul className="flex items-center gap-10 text-sm uppercase tracking-[0.2em] text-gray-600">

            <li>
              <a
                href="#projects"
                className="hover:text-emerald-700 transition-colors"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="hover:text-emerald-700 transition-colors"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#education"
                className="hover:text-emerald-700 transition-colors"
              >
                Education
              </a>
            </li>

            <li>
              <a
                href="#skills"
                className="hover:text-emerald-700 transition-colors"
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="hover:text-emerald-700 transition-colors"
              >
                Contact
              </a>
            </li>

          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
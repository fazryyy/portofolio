import ThemeToggle from "./ThemeToggle";
<ThemeToggle />
export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <h1 className="font-bold text-xl text-slate-900">
          Muhamad Fazri
        </h1>

        <nav className="hidden md:flex gap-8 text-slate-600">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

      </div>
    </header>
  );
}
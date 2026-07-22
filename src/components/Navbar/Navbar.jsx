function Navbar() {
  return (
    <nav className="w-full h-20 flex items-center justify-between px-10 bg-slate-900">
      <h1 className="text-2xl font-bold text-cyan-400">
        Bhurendra
      </h1>

      <ul className="flex gap-8 text-white">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </ul>
    </nav>
  );
}

export default Navbar;
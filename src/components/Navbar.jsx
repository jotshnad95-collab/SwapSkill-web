function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto mt-5 flex items-center justify-between px-8 py-4 bg-white/70 backdrop-blur-md rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold text-blue-600">
        SkillSwap
      </h1>

      <div className="space-x-8 font-medium">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;
const Navbar = () => {
  return (
    <header className="border-b border-white/10 bg-white/5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          🌤️ Weather App
        </h1>

        {/* Right Side */}
        <button className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20">
          °C
        </button>
      </div>
    </header>
  );
};

export default Navbar;
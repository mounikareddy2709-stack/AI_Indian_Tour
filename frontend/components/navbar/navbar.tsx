export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-orange-500 cursor-pointer">
          🇮🇳 Indian Tour
        </h1>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <li className="hover:text-orange-500 transition cursor-pointer">Home</li>
          <li className="hover:text-orange-500 transition cursor-pointer">Explore</li>
          <li className="hover:text-orange-500 transition cursor-pointer">Transport</li>
          <li className="hover:text-orange-500 transition cursor-pointer">AI Planner</li>
          <li className="hover:text-orange-500 transition cursor-pointer">Contact</li>
        </ul>

        {/* Button */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl transition">
          Login
        </button>

      </div>
    </nav>
  );
}
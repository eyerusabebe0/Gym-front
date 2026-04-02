// components/Header.js
import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-black border-b border-yellow-600 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2">

          <Link to="/" className="text-3xl sm:text-4xl font-bold text-yellow-400 drop-shadow-[0_0_12px_#facc15] cursor-pointer hover:animate-pulse">
            JEFIT
          </Link>

          <button
            className="sm:hidden text-yellow-400 text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          <nav className="hidden sm:flex gap-6 text-gray-100 font-medium">
            <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
            <Link to="/about" className="hover:text-yellow-400 transition">About</Link>
            <Link to="/service" className="hover:text-yellow-400 transition">Service</Link>
            <Link to="/programs" className="hover:text-yellow-400 transition">Programs</Link>
            <Link to="/pricing" className="hover:text-yellow-400 transition">Pricing</Link>
            <Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link>
          </nav>
        </div>

        <div className={`sm:hidden bg-black border-t border-yellow-600 transition-all duration-500 overflow-hidden ${open ? "max-h-96 py-4" : "max-h-0"}`}>
          <nav className="flex flex-col gap-4 text-gray-100 font-medium">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/service" onClick={() => setOpen(false)}>Service</Link>
            <Link to="/programs" onClick={() => setOpen(false)}>Programs</Link>
            <Link to="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
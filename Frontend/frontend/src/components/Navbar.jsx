
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-xl bg-teal-600 flex items-center justify-center text-white text-2xl font-bold">
            +
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Medica<span className="text-teal-600">Care</span>
            </h1>
            <p className="text-[10px] text-gray-500">
              Personalized Care. Better Health.
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#resources">Patient Resources</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact Us</a>
        </div>

        {/* Phone Number */}
        <div className="hidden lg:flex items-center gap-2 text-teal-700 font-medium">
          <Phone size={20} />
          <span>7906118808</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t px-6 py-4 space-y-4 bg-white">
          <a href="#home" className="block" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#services" className="block" onClick={() => setMenuOpen(false)}>
            Services
          </a>

          <a href="#about" className="block" onClick={() => setMenuOpen(false)}>
            About Us
          </a>

          <a href="#resources" className="block" onClick={() => setMenuOpen(false)}>
            Patient Resources
          </a>

          <a href="#reviews" className="block" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>

          <a href="#contact" className="block" onClick={() => setMenuOpen(false)}>
            Contact Us
          </a>

          <div className="flex items-center gap-2 text-teal-700 font-medium pt-2">
            <Phone size={18} />
            <span>7906118808</span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

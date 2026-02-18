import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">YG</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-blue-900">YES GAS</h1>
            <p className="text-xs text-orange-600 font-medium">Fueling Your Home</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#services" className="text-gray-700 hover:text-blue-900 font-medium transition">
            Services
          </a>
          <a href="#why-us" className="text-gray-700 hover:text-blue-900 font-medium transition">
            Why Us
          </a>
          <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium transition">
            Contact
          </a>
          <button
            onClick={onBookClick}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-4 px-4 space-y-3">
          <a href="#services" className="block text-gray-700 hover:text-blue-900 font-medium">
            Services
          </a>
          <a href="#why-us" className="block text-gray-700 hover:text-blue-900 font-medium">
            Why Us
          </a>
          <a href="#contact" className="block text-gray-700 hover:text-blue-900 font-medium">
            Contact
          </a>
          <button
            onClick={onBookClick}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}

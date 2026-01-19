import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-coffee-950/95 backdrop-blur-md border-b border-coffee-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-2">
              <div className="text-2xl font-serif font-bold text-amber-600">
                Marlbrew
              </div>
              <span className="text-sm text-coffee-400">St.</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#menu"
              className="text-coffee-100 hover:text-amber-600 transition-colors"
            >
              Menu
            </a>
            <a
              href="#events"
              className="text-coffee-100 hover:text-amber-600 transition-colors"
            >
              Events
            </a>
            <a
              href="#contact"
              className="text-coffee-100 hover:text-amber-600 transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-coffee-100 hover:text-amber-600 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-coffee-800">
            <a
              href="#menu"
              className="block py-2 text-coffee-100 hover:text-amber-600 transition-colors"
            >
              Menu
            </a>
            <a
              href="#events"
              className="block py-2 text-coffee-100 hover:text-amber-600 transition-colors"
            >
              Events
            </a>
            <a
              href="#contact"
              className="block py-2 text-coffee-100 hover:text-amber-600 transition-colors"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

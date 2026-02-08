import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import LOGO from "../assets/logo-1.png";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 bg-transparent text-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link
              to="/"
              className="text-2xl font-bold !text-white transition-colors uppercase"
            >
              <img src={LOGO} className="w-80 p-8" />
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `!text-gray-900 hover:!text-primary-50 transition-colors duration-200 ${isActive ? "underline decoration-2 decoration-secondary" : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `!text-gray-900 hover:!text-primary-50 transition-colors duration-200 ${isActive ? "underline decoration-2 decoration-secondary" : ""}`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `!text-gray-900 hover:!text-primary-50 transition-colors duration-200 ${isActive ? "underline decoration-2 decoration-secondary" : ""}`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Get Started Button */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-primary hover:bg-primary-50 text-white !text-white px-6 py-2.5 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Contact
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-lg bg-primary hover:bg-primary-50 text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-gray-900/95 backdrop-blur-sm rounded-lg mt-2 ${
            isMenuOpen
              ? "max-h-[500px] opacity-100 pb-4"
              : "max-h-0 opacity-0 pb-0"
          }`}
        >
          <div className="flex flex-col items-center text-center space-y-2 pt-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 text-white hover:bg-gray-800 rounded ${isActive ? "underline decoration-2 decoration-secondary" : ""}`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `px-4 py-2 text-white hover:bg-gray-800 rounded ${isActive ? "underline decoration-2 decoration-secondary" : ""}`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-4 py-2 text-white hover:bg-gray-800 rounded ${isActive ? "underline decoration-2 decoration-secondary" : ""}`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </NavLink>
            <div className="pt-4 px-4 w-full flex justify-center">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-50 text-white px-6 py-3 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

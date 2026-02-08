import { Link } from "react-router-dom";
import { Instagram, Linkedin } from "lucide-react";
import LOGO from "../assets/logo-white-2.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content - in-line, nav centered on page */}
        <div className="flex flex-row flex-wrap items-center gap-6 sm:gap-8 mb-8">
          {/* Brand Logo - left */}
          <div className="flex-1 flex justify-start min-w-0">
            <Link to="/" className="block">
              <img
                src={LOGO}
                alt="Berra"
                className="h-16 w-auto object-contain opacity-100 hover:opacity-90 transition-opacity"
              />
            </Link>
          </div>

          {/* Navigation Links - centered */}
          <nav className="flex flex-row items-center justify-center gap-6 flex-shrink-0">
            <Link
              to="/services"
              className="!text-white hover:!text-primary-200 transition-colors font-medium text-lg"
            >
              Services
            </Link>
            <Link
              to="/contact"
              className="!text-white hover:!text-primary-200 transition-colors font-medium text-lg"
            >
              Contact
            </Link>
          </nav>

          {/* Social Media Icons - right */}
          <div className="flex-1 flex justify-end items-center gap-4 min-w-0">
            {/*             <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-white hover:!text-primary-200 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a> */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-white hover:!text-primary-200 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-7 w-7" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-white hover:!text-primary-200 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-7 w-7" />
            </a>
            {/*             <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-white hover:!text-primary-200 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="!text-white hover:!text-primary-200 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a> */}
          </div>
        </div>

        {/* Copyright Disclaimer - Below */}
        <div className="border-t border-white pt-8 text-center text-sm !text-white">
          <p>&copy; {currentYear} Berra Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

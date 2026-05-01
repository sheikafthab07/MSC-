import { useState } from "react";
import { useLocation } from "wouter";
import { Download, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const navigate = (href: string) => {
    setLocation(href);
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav style={{ backgroundColor: "#0D2244" }} className="fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer rounded-xl px-3 py-2"
            style={{ backgroundColor: "rgba(255,255,255,0.96)" }}
            onClick={() => navigate("/")}
          >
            <img
              src="/ms-logo-transparent.png"
              alt="Multi Support"
              className="h-16 w-auto object-contain"
              style={{ maxWidth: "240px" }}
            />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => navigate(link.href)}
                className={`text-sm font-medium transition-colors ${
                  location === link.href ? "text-green-400" : "text-white hover:text-green-400"
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Company Profile Button */}
          <div className="hidden md:flex">
            <button
              style={{ backgroundColor: "#7BC242" }}
              className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded hover:opacity-90 transition-opacity"
            >
              <Download className="h-4 w-4" />
              Company Profile
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div style={{ backgroundColor: "#0D2244" }} className="md:hidden border-t border-blue-800 px-4 py-4 flex flex-col gap-3">
          <div className="mb-2">
            <img src="/ms-logo-transparent.png" alt="Multi Support" className="h-12 w-auto object-contain" style={{ maxWidth: "180px" }} />
          </div>
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => navigate(link.href)}
              className={`text-left font-medium py-1 transition-colors ${
                location === link.href ? "text-green-400" : "text-white hover:text-green-400"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            style={{ backgroundColor: "#7BC242" }}
            className="flex items-center justify-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded w-full mt-2"
          >
            <Download className="h-4 w-4" />
            Company Profile
          </button>
        </div>
      )}
    </nav>
  );
}

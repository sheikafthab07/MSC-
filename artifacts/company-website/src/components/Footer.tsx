import { useLocation } from "wouter";
import { Download, ExternalLink, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  const [, setLocation] = useLocation();

  const navigate = (href: string) => {
    setLocation(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{ backgroundColor: "#111827" }} className="pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Logo */}
          <div className="md:col-span-1">
            <div
              className="inline-flex items-center rounded-xl px-4 py-3 mb-4"
              style={{ backgroundColor: "rgba(255,255,255,0.96)" }}
            >
              <img
                src="/ms-logo-transparent.png"
                alt="Multi Support"
                className="h-16 w-auto object-contain"
                style={{ maxWidth: "220px" }}
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "#7BC242" }}>Quick links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate("/about")} className="text-gray-400 hover:text-white text-sm transition-colors">About us</button>
              </li>
              <li>
                <button onClick={() => navigate("/contact")} className="text-gray-400 hover:text-white text-sm transition-colors">Contact us</button>
              </li>
              <li>
                <button onClick={() => navigate("/services")} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2">
                  Services
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">Trending</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "#7BC242" }}>Popular links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate("/services")} className="text-gray-400 hover:text-white text-sm transition-colors">Manpower</button>
              </li>
              <li>
                <button onClick={() => navigate("/contact")} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                  Get quote <ExternalLink className="h-3 w-3" />
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                  Company Profile <Download className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "#7BC242" }}>Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                  Help <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                  Supports <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-gray-500 text-xs">
          <span>Copyrights {new Date().getFullYear()} Multi Support General Contracting Company. CR: 7053368804</span>
          <span>VAT: 314562192100003</span>
        </div>
      </div>
    </footer>
  );
}

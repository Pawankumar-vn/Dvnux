import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { LINUX_LOGO_URL } from "./DistroLogo";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "#hero", isPage: false },
    { name: "Learn", href: "/learn", isPage: true },
    { name: "Distros", href: "#cards", isPage: false },
    { name: "Compare", href: "#compare", isPage: false },
  ];

  const handleNavigation = (href: string, isPage: boolean) => {
    if (isPage) {
      navigate(href);
    } else if (href.startsWith("#")) {
      if (location.pathname === "/") {
        if (href === "#hero") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }
      } else {
        navigate("/", {
          state: { scrollTo: href === "#hero" ? undefined : href },
        });
      }
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    setIsMenuOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const isActive = (item: { href: string; isPage: boolean }) => {
    if (item.isPage) {
      return location.pathname === item.href;
    }
    return item.href === "#hero" && location.pathname === "/";
  };

  return (
    <nav className="bg-[#050507]/80 backdrop-blur-xl border-b border-zinc-800/80 w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2.5 cursor-pointer group focus:outline-none"
          >
            <img
              src={LINUX_LOGO_URL}
              alt="Dvnux Linux logo"
              className="w-7 h-7 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-white text-lg font-semibold tracking-tight">
              Dvnux
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => handleNavigation(item.href, item.isPage)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive(item)
                    ? "text-white bg-zinc-900 border border-zinc-800"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/70 border border-transparent"
                }`}
              >
                {item.name}
              </button>
            ))}

            <div className="w-px h-5 bg-gray-800 mx-2" />

            <button
              type="button"
              onClick={() => handleNavigation("/quiz", true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 inline-flex items-center gap-1.5 cursor-pointer ${
                location.pathname === "/quiz"
                  ? "bg-gray-200 text-black"
                  : "bg-white text-black hover:bg-gray-200"
              }`}
            >
              Take Quiz
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-gray-400 hover:text-white focus:outline-none p-2 rounded-lg hover:bg-gray-900 transition-colors"
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-3">
            <div className="px-2 pt-2 pb-2 space-y-1 bg-gray-900/95 border border-gray-800 rounded-xl mt-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.href, item.isPage)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 w-full text-left ${
                    isActive(item)
                      ? "text-white bg-gray-800"
                      : "text-gray-400 hover:text-white hover:bg-gray-800/60"
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavigation("/quiz", true)}
                className="mt-1 w-full bg-white text-black px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-1.5"
              >
                Take Quiz
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

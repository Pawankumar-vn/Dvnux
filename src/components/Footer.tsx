import type React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LINUX_LOGO_URL } from "./DistroLogo";

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionLink = (hash: string) => {
    if (location.pathname === "/") {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollTo: hash } });
    }
  };

  const popularDistros = [
    { name: "Ubuntu", key: "ubuntu" },
    { name: "Debian", key: "debian" },
    { name: "Fedora", key: "fedora" },
    { name: "Arch Linux", key: "arch" },
    { name: "CentOS / Rocky / Alma", key: "centos" },
    { name: "Kali Linux", key: "kali" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#050507] via-zinc-950 to-zinc-900/50 text-white border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={LINUX_LOGO_URL}
                alt="Dvnux logo"
                className="w-7 h-7 object-contain"
              />
              <span className="text-white text-lg font-semibold tracking-tight">
                Dvnux
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Learn, compare, and choose the right Linux distribution with
              confidence.
            </p>
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-semibold tracking-wider uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/learn"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Learn Linux
                </Link>
              </li>
              <li>
                <Link
                  to="/quiz"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Distro Quiz
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink("#compare")}
                  className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  Compare Distros
                </button>
              </li>
            </ul>
          </div>

          {/* Distributions */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-semibold tracking-wider uppercase">
              Distributions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularDistros.map((distro) => (
                <li key={distro.key}>
                  <Link
                    to={`/distro?distro=${distro.key}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {distro.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-semibold tracking-wider uppercase">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/Pawankumar-vn/Dvnux-Project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="https://wiki.archlinux.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Arch Wiki
                </a>
              </li>
              <li>
                <a
                  href="https://help.ubuntu.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Ubuntu Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Dvnux. All rights reserved.</p>
          <p>Built for the Linux community</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

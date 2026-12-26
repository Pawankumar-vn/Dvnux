import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";
import DistroLogo, { type DistroKey } from "./DistroLogo";

const QUICK_DISTROS: { key: DistroKey; label: string }[] = [
  { key: "ubuntu", label: "Ubuntu" },
  { key: "debian", label: "Debian" },
  { key: "fedora", label: "Fedora" },
  { key: "arch", label: "Arch" },
  { key: "centos", label: "CentOS / Rocky" },
  { key: "kali", label: "Kali" },
];

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  const scrollToIntro = () => {
    const introSection = document.querySelector("#intro");
    if (introSection) {
      introSection.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: "#intro" } });
    }
  };

  const goToLearn = () => {
    navigate("/learn");
  };

  return (
    <section
      id="hero"
      className="relative bg-black min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-14"
    >
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "radial-gradient(circle, #333 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.85)_82%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Main Heading (exact original text) */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 sm:mb-7 leading-[1.08] tracking-tight">
          Gateway to the Linux World
        </h1>

        {/* Subtext (exact original text) */}
        <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-9 sm:mb-10 leading-relaxed">
          Dvnux make Linux choice less overwhelming by helping you learn,
          compare, and{" "}
          <span className="text-white font-medium">
            choose your distro confidently
          </span>{" "}
          through a clean, fast, and intuitive way to explore Linux distros.
        </p>

        {/* Buttons (exact original text) */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-14">
          <button
            type="button"
            onClick={scrollToIntro}
            className="w-full sm:w-auto bg-white text-black px-8 py-3 rounded-lg font-medium text-base hover:bg-gray-200 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goToLearn}
            className="w-full sm:w-auto border border-gray-700 text-white px-8 py-3 rounded-lg font-medium text-base hover:border-gray-500 hover:bg-gray-900/80 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-gray-400" />
            Learn Linux
          </button>
        </div>

        {/* Helpful Quick-Jump Distro Bar */}
        <div className="max-w-3xl mx-auto pt-8 border-t border-gray-900">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
            Quick Explore
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {QUICK_DISTROS.map((distro) => (
              <button
                key={distro.key}
                type="button"
                onClick={() => navigate(`/distro?distro=${distro.key}`)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-gray-900/70 border border-gray-800 hover:border-gray-600 hover:bg-gray-900 text-gray-300 hover:text-white text-xs sm:text-sm transition-all duration-200 cursor-pointer"
              >
                <DistroLogo
                  distro={distro.key}
                  size="sm"
                  className="!w-5 !h-5 !p-0.5 !rounded-full !border-0 !bg-transparent"
                />
                <span>{distro.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

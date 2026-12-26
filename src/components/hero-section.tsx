import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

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
      className="relative bg-black min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "radial-gradient(circle, #333 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Subtle Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_80%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center py-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.08] tracking-tight">
          Gateway to the Linux World
        </h1>

        <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Dvnux makes choosing Linux less overwhelming by helping you learn,
          compare, and{" "}
          <span className="text-white font-medium">
            choose your distro confidently
          </span>{" "}
          in one clean, fast interface.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <button
            type="button"
            onClick={scrollToIntro}
            className="w-full sm:w-auto bg-white text-black px-7 py-3 rounded-lg font-medium text-base hover:bg-gray-200 transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goToLearn}
            className="w-full sm:w-auto border border-gray-700 text-white px-7 py-3 rounded-lg font-medium text-base hover:border-gray-500 hover:bg-gray-900/80 transition-all duration-200 cursor-pointer"
          >
            Learn Linux
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

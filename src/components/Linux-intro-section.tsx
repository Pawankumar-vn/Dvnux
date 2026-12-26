import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Compass,
  Layers,
  Package,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const LinuxIntroSection: React.FC = () => {
  const navigate = useNavigate();

  const linuxFeatures = [
    {
      title: "Open Source Freedom",
      description:
        "Complete access to source code, modify and distribute freely. Built by the community, for the community.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/25 flex items-center justify-center text-green-400">
          <Code2 className="w-6 h-6" />
        </div>
      ),
    },
    {
      title: "Terminal Power",
      description:
        "Command-line interface that gives you complete control over your system with powerful scripting capabilities.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
          <Terminal className="w-6 h-6" />
        </div>
      ),
    },
    {
      title: "Multiple Distributions",
      description:
        "Choose from hundreds of distributions tailored for different needs — from beginner-friendly to advanced systems.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400">
          <Layers className="w-6 h-6" />
        </div>
      ),
    },
    {
      title: "Package Management",
      description:
        "Install, update, and remove software easily with powerful package managers like APT, DNF, and Pacman.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
          <Package className="w-6 h-6" />
        </div>
      ),
    },
    {
      title: "Security & Privacy",
      description:
        "Built-in security features, regular updates, and complete control over your data and privacy settings.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
          <ShieldCheck className="w-6 h-6" />
        </div>
      ),
    },
    {
      title: "Start Your Linux Journey",
      description:
        "Discover the power of open-source computing with structured guides, commands, and practical resources.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
          <Compass className="w-6 h-6" />
        </div>
      ),
      isCallToAction: true,
    },
  ];

  return (
    <section
      id="intro"
      className="bg-[#050507] py-16 sm:py-20 lg:py-24 border-t border-zinc-900/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            What is Linux?
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Everything you need to know about the world&apos;s most flexible and
            reliable open-source operating system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {linuxFeatures.map((feature) => (
            <div
              key={feature.title}
              className="bg-zinc-950/80 border border-zinc-800/80 rounded-2xl p-6 sm:p-7 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col"
            >
              <div className="mb-5">{feature.icon}</div>

              <h3 className="text-white text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed flex-1">
                {feature.description}
              </p>

              {feature.isCallToAction && (
                <button
                  type="button"
                  onClick={() => navigate("/learn")}
                  className="mt-6 w-fit bg-white text-black px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LinuxIntroSection;

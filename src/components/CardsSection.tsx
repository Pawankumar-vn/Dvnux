import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DistroLogo, { type DistroKey } from "./DistroLogo";

type FilterKey = "all" | "Beginner" | "Intermediate" | "Advanced";

interface DistroCardItem {
  name: string;
  description: string;
  key: DistroKey;
  difficulty: Exclude<FilterKey, "all">;
  pkg: string;
  release: string;
  bestFor: string;
}

const LINUX_DISTROS: DistroCardItem[] = [
  {
    name: "Ubuntu",
    description:
      "User-friendly and widely popular, ideal for desktops, servers, cloud computing, programming, and backed by a huge community.",
    key: "ubuntu",
    difficulty: "Beginner",
    pkg: "APT",
    release: "LTS / Fixed",
    bestFor: "Beginners & Daily Use",
  },
  {
    name: "Debian",
    description:
      "Stable and reliable foundation for many distros, excellent for servers, development, and long-term production environments.",
    key: "debian",
    difficulty: "Intermediate",
    pkg: "APT",
    release: "Fixed",
    bestFor: "Servers & Stability",
  },
  {
    name: "Fedora",
    description:
      "Cutting-edge, developer-focused Linux featuring the latest software and tight integration with Red Hat ecosystems.",
    key: "fedora",
    difficulty: "Intermediate",
    pkg: "DNF",
    release: "Fixed (6 mo)",
    bestFor: "Developers",
  },
  {
    name: "Arch Linux",
    description:
      "Lightweight and highly customizable, preferred by users seeking full control, rolling updates, and deep Linux understanding.",
    key: "arch",
    difficulty: "Advanced",
    pkg: "Pacman",
    release: "Rolling",
    bestFor: "Customization & DIY",
  },
  {
    name: "CentOS / Rocky / AlmaLinux",
    description:
      "Enterprise-grade stability built for servers, cloud deployments, enterprise apps, and long-term production reliability.",
    key: "centos",
    difficulty: "Intermediate",
    pkg: "DNF / YUM",
    release: "LTS",
    bestFor: "Enterprise & Cloud",
  },
  {
    name: "Kali Linux",
    description:
      "Specialized distribution for cybersecurity, penetration testing, ethical hacking, digital forensics, and security research.",
    key: "kali",
    difficulty: "Advanced",
    pkg: "APT",
    release: "Rolling",
    bestFor: "Security & Pentesting",
  },
];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Distros" },
  { key: "Beginner", label: "Beginner" },
  { key: "Intermediate", label: "Intermediate" },
  { key: "Advanced", label: "Advanced" },
];

const DIFFICULTY_STYLES: Record<Exclude<FilterKey, "all">, string> = {
  Beginner: "bg-green-950/70 text-green-300 border-green-700/40",
  Intermediate: "bg-yellow-950/70 text-yellow-300 border-yellow-700/40",
  Advanced: "bg-red-950/70 text-red-300 border-red-700/40",
};

const CardsSection: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterKey>("all");

  const visibleDistros =
    filter === "all"
      ? LINUX_DISTROS
      : LINUX_DISTROS.filter((d) => d.difficulty === filter);

  return (
    <section
      id="cards"
      className="bg-[#050507] py-16 sm:py-20 lg:py-24 border-t border-zinc-900/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Popular Linux Distributions
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Filter by experience level to quickly find the right Linux
            distribution for your workflow.
          </p>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-gray-900/70 border border-gray-800 rounded-xl">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  filter === item.key
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleDistros.map((distro) => (
            <button
              key={distro.key}
              type="button"
              onClick={() => navigate(`/distro?distro=${distro.key}`)}
              className="relative group text-left bg-zinc-950/80 border border-zinc-800/80 rounded-2xl p-6 sm:p-7 hover:border-zinc-600 hover:bg-zinc-900/60 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="transition-transform duration-300 group-hover:scale-105">
                  <DistroLogo distro={distro.key} size="md" />
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border ${DIFFICULTY_STYLES[distro.difficulty]}`}
                >
                  {distro.difficulty}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 mb-2.5">
                <h3 className="text-white text-xl font-semibold group-hover:text-gray-100 transition-colors">
                  {distro.name}
                </h3>
                <ArrowRight className="w-5 h-5 text-gray-500 shrink-0 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
              </div>

              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors flex-1 mb-5">
                {distro.description}
              </p>

              {/* At-a-glance specs */}
              <div className="pt-4 border-t border-gray-800/80 flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2 py-1 rounded bg-gray-800/90 text-gray-300 font-mono">
                  {distro.pkg}
                </span>
                <span className="px-2 py-1 rounded bg-gray-800/90 text-gray-300">
                  {distro.release}
                </span>
                <span className="text-gray-500 ml-auto">{distro.bestFor}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="text-gray-400 text-base sm:text-lg mb-5">
            Can&apos;t decide which distribution to choose?
          </p>
          <button
            type="button"
            onClick={() => navigate("/quiz")}
            className="bg-white text-black px-7 py-3 rounded-lg font-medium text-base hover:bg-gray-200 transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
          >
            Take Our Quiz
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CardsSection;

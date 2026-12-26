import type React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Minus, Plus } from "lucide-react";
import DistroLogo, { type DistroKey } from "./DistroLogo";

const COMPARE_PRESETS: { label: string; distros: DistroKey[] }[] = [
  { label: "Ubuntu vs Fedora", distros: ["ubuntu", "fedora"] },
  { label: "Debian vs CentOS", distros: ["debian", "centos"] },
  { label: "Arch vs Fedora", distros: ["arch", "fedora"] },
];

interface DistroData {
  name: string;
  key: DistroKey;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  packageManager: string;
  desktopEnvironment: string[];
  releaseModel: "Fixed" | "Rolling" | "LTS";
  systemRequirements: {
    ram: string;
    storage: string;
    processor: string;
  };
  bestFor: string[];
  pros: string[];
  cons: string[];
  popularity: number;
  stability: number;
  performance: number;
  community: number;
  documentation: number;
}

const DISTROS_DATA: Record<DistroKey, DistroData> = {
  ubuntu: {
    name: "Ubuntu",
    key: "ubuntu",
    difficulty: "Beginner",
    packageManager: "APT (Advanced Package Tool)",
    desktopEnvironment: ["GNOME", "KDE", "XFCE", "MATE"],
    releaseModel: "LTS",
    systemRequirements: {
      ram: "4GB minimum, 8GB recommended",
      storage: "25GB minimum",
      processor: "2 GHz dual core",
    },
    bestFor: ["Desktop users", "Beginners", "Development", "Gaming"],
    pros: [
      "Large community",
      "Excellent hardware support",
      "User-friendly",
      "Regular updates",
    ],
    cons: [
      "Can be resource heavy",
      "Some proprietary software",
      "Snap packages controversy",
    ],
    popularity: 95,
    stability: 85,
    performance: 80,
    community: 95,
    documentation: 90,
  },
  debian: {
    name: "Debian",
    key: "debian",
    difficulty: "Intermediate",
    packageManager: "APT (Advanced Package Tool)",
    desktopEnvironment: ["GNOME", "KDE", "XFCE", "LXDE", "Cinnamon"],
    releaseModel: "Fixed",
    systemRequirements: {
      ram: "1GB minimum, 4GB recommended",
      storage: "10GB minimum",
      processor: "1 GHz processor",
    },
    bestFor: ["Servers", "Stable systems", "Advanced users", "Development"],
    pros: ["Extremely stable", "Free software focus", "Lightweight", "Secure"],
    cons: ["Older packages", "Complex installation", "Less beginner-friendly"],
    popularity: 75,
    stability: 95,
    performance: 85,
    community: 80,
    documentation: 85,
  },
  fedora: {
    name: "Fedora",
    key: "fedora",
    difficulty: "Intermediate",
    packageManager: "DNF (Dandified YUM)",
    desktopEnvironment: ["GNOME", "KDE", "XFCE", "MATE", "Cinnamon"],
    releaseModel: "Fixed",
    systemRequirements: {
      ram: "2GB minimum, 4GB recommended",
      storage: "20GB minimum",
      processor: "2 GHz dual core",
    },
    bestFor: ["Developers", "Latest software", "Testing", "Red Hat ecosystem"],
    pros: [
      "Cutting-edge software",
      "Strong security",
      "Good hardware support",
      "Active development",
    ],
    cons: ["Frequent updates", "Can be unstable", "Shorter support cycle"],
    popularity: 70,
    stability: 75,
    performance: 85,
    community: 85,
    documentation: 80,
  },
  arch: {
    name: "Arch Linux",
    key: "arch",
    difficulty: "Advanced",
    packageManager: "Pacman",
    desktopEnvironment: ["Custom", "i3", "GNOME", "KDE", "XFCE"],
    releaseModel: "Rolling",
    systemRequirements: {
      ram: "512MB minimum, 2GB recommended",
      storage: "2GB minimum",
      processor: "x86_64 compatible",
    },
    bestFor: ["Advanced users", "Customization", "Learning", "Minimal systems"],
    pros: [
      "Highly customizable",
      "Rolling release",
      "Excellent documentation",
      "Lightweight",
    ],
    cons: [
      "Steep learning curve",
      "Manual configuration",
      "Can break",
      "Time-consuming",
    ],
    popularity: 60,
    stability: 70,
    performance: 95,
    community: 90,
    documentation: 95,
  },
  centos: {
    name: "CentOS / Rocky / AlmaLinux",
    key: "centos",
    difficulty: "Intermediate",
    packageManager: "YUM / DNF",
    desktopEnvironment: ["GNOME", "KDE", "XFCE", "Server (No GUI)"],
    releaseModel: "LTS",
    systemRequirements: {
      ram: "2GB minimum, 4GB recommended",
      storage: "20GB minimum",
      processor: "2 GHz dual core",
    },
    bestFor: ["Servers", "Enterprise", "Production", "Cloud deployments"],
    pros: [
      "Enterprise-grade",
      "Long-term support",
      "Stable",
      "Red Hat compatible",
    ],
    cons: ["Older packages", "Less desktop-friendly", "Complex for beginners"],
    popularity: 65,
    stability: 95,
    performance: 80,
    community: 75,
    documentation: 80,
  },
  kali: {
    name: "Kali Linux",
    key: "kali",
    difficulty: "Advanced",
    packageManager: "APT (Advanced Package Tool)",
    desktopEnvironment: ["XFCE", "GNOME", "KDE", "MATE"],
    releaseModel: "Rolling",
    systemRequirements: {
      ram: "2GB minimum, 4GB recommended",
      storage: "20GB minimum",
      processor: "2 GHz dual core",
    },
    bestFor: [
      "Penetration testing",
      "Security research",
      "Ethical hacking",
      "Digital forensics",
    ],
    pros: [
      "Security tools included",
      "Regular updates",
      "Professional support",
      "Specialized",
    ],
    cons: [
      "Not for general use",
      "Overkill for beginners",
      "Security-focused only",
    ],
    popularity: 50,
    stability: 80,
    performance: 75,
    community: 70,
    documentation: 85,
  },
};

const ComparisonTool: React.FC = () => {
  const [selectedDistros, setSelectedDistros] = useState<DistroKey[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleDistroToggle = (distroKey: DistroKey) => {
    setSelectedDistros((prev) => {
      if (prev.includes(distroKey)) {
        return prev.filter((d) => d !== distroKey);
      }
      if (prev.length < 3) {
        return [...prev, distroKey];
      }
      return prev;
    });
  };

  const handleCompare = () => {
    if (selectedDistros.length >= 2) {
      setShowComparison(true);
      document
        .querySelector("#compare")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resetComparison = () => {
    setSelectedDistros([]);
    setShowComparison(false);
  };

  const getRatingBar = (value: number) => (
    <div className="flex items-center gap-2.5">
      <div className="w-24 bg-gray-800 rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs text-gray-400 w-9 text-right tabular-nums">
        {value}%
      </span>
    </div>
  );

  if (showComparison) {
    return (
      <section className="bg-[#050507] py-16 sm:py-20 lg:py-24 border-t border-zinc-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Distribution Comparison
            </h2>
            <button
              type="button"
              onClick={resetComparison}
              className="w-fit bg-gray-900 border border-gray-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Selection
            </button>
          </div>

          <div className="bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800 bg-gray-900/70">
                    <th className="text-left p-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Feature
                    </th>
                    {selectedDistros.map((distroKey) => (
                      <th
                        key={distroKey}
                        className="text-center p-5 min-w-[200px]"
                      >
                        <div className="flex flex-col items-center gap-2.5">
                          <DistroLogo distro={distroKey} size="sm" />
                          <span className="text-white text-sm font-semibold">
                            {DISTROS_DATA[distroKey].name}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-gray-800/80">
                    <td className="p-5 text-gray-400 font-medium">Difficulty</td>
                    {selectedDistros.map((distroKey) => (
                      <td key={distroKey} className="p-5 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            DISTROS_DATA[distroKey].difficulty === "Beginner"
                              ? "bg-green-900/60 text-green-300 border border-green-700/40"
                              : DISTROS_DATA[distroKey].difficulty ===
                                  "Intermediate"
                                ? "bg-yellow-900/60 text-yellow-300 border border-yellow-700/40"
                                : "bg-red-900/60 text-red-300 border border-red-700/40"
                          }`}
                        >
                          {DISTROS_DATA[distroKey].difficulty}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-800/80">
                    <td className="p-5 text-gray-400 font-medium">
                      Package Manager
                    </td>
                    {selectedDistros.map((distroKey) => (
                      <td
                        key={distroKey}
                        className="p-5 text-center text-gray-200"
                      >
                        {DISTROS_DATA[distroKey].packageManager}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-800/80">
                    <td className="p-5 text-gray-400 font-medium">
                      Release Model
                    </td>
                    {selectedDistros.map((distroKey) => (
                      <td
                        key={distroKey}
                        className="p-5 text-center text-gray-200"
                      >
                        {DISTROS_DATA[distroKey].releaseModel}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-800/80">
                    <td className="p-5 text-gray-400 font-medium">
                      RAM Requirements
                    </td>
                    {selectedDistros.map((distroKey) => (
                      <td
                        key={distroKey}
                        className="p-5 text-center text-gray-200"
                      >
                        {DISTROS_DATA[distroKey].systemRequirements.ram}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-800/80">
                    <td className="p-5 text-gray-400 font-medium">
                      Storage Requirements
                    </td>
                    {selectedDistros.map((distroKey) => (
                      <td
                        key={distroKey}
                        className="p-5 text-center text-gray-200"
                      >
                        {DISTROS_DATA[distroKey].systemRequirements.storage}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-800/80">
                    <td className="p-5 text-gray-400 font-medium">Best For</td>
                    {selectedDistros.map((distroKey) => (
                      <td key={distroKey} className="p-5">
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          {DISTROS_DATA[distroKey].bestFor.map((use) => (
                            <span
                              key={use}
                              className="bg-blue-900/50 border border-blue-700/40 text-blue-300 px-2 py-0.5 rounded text-xs"
                            >
                              {use}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  {(
                    [
                      ["Popularity", "popularity"],
                      ["Stability", "stability"],
                      ["Performance", "performance"],
                      ["Community Support", "community"],
                      ["Documentation", "documentation"],
                    ] as const
                  ).map(([label, metric], idx, arr) => (
                    <tr
                      key={metric}
                      className={
                        idx < arr.length - 1
                          ? "border-b border-gray-800/80"
                          : ""
                      }
                    >
                      <td className="p-5 text-gray-400 font-medium">{label}</td>
                      {selectedDistros.map((distroKey) => (
                        <td key={distroKey} className="p-5">
                          <div className="flex justify-center">
                            {getRatingBar(DISTROS_DATA[distroKey][metric])}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
            {selectedDistros.map((distroKey) => (
              <div
                key={distroKey}
                className="bg-gray-900/50 rounded-2xl border border-gray-800 p-6"
              >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <DistroLogo distro={distroKey} size="sm" />
                      <h3 className="text-lg font-semibold text-white">
                        {DISTROS_DATA[distroKey].name}
                      </h3>
                    </div>
                    <Link
                      to={`/distro?distro=${distroKey}`}
                      className="text-xs text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 shrink-0"
                    >
                      Guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-green-400 text-sm font-medium mb-2">
                      Pros
                    </h4>
                    <ul className="space-y-1.5">
                      {DISTROS_DATA[distroKey].pros.map((pro) => (
                        <li
                          key={pro}
                          className="text-gray-300 text-sm flex items-start gap-2"
                        >
                          <Plus className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-red-400 text-sm font-medium mb-2">
                      Cons
                    </h4>
                    <ul className="space-y-1.5">
                      {DISTROS_DATA[distroKey].cons.map((con) => (
                        <li
                          key={con}
                          className="text-gray-300 text-sm flex items-start gap-2"
                        >
                          <Minus className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#050507] py-16 sm:py-20 lg:py-24 border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Compare Linux Distributions
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-6">
            Select 2 to 3 distributions to compare their features, requirements,
            and ratings side by side.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="text-xs text-gray-500 mr-1">Quick compare:</span>
            {COMPARE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setSelectedDistros(preset.distros);
                  setShowComparison(true);
                  document
                    .querySelector("#compare")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800 hover:border-gray-600 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
            <span className="tabular-nums">
              Selected: {selectedDistros.length} / 3
            </span>
            {selectedDistros.length >= 2 && (
              <button
                type="button"
                onClick={handleCompare}
                className="bg-white text-black px-5 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
              >
                Compare Now
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(Object.values(DISTROS_DATA) as DistroData[]).map((distro) => {
            const isSelected = selectedDistros.includes(distro.key);
            const isDisabled = selectedDistros.length >= 3 && !isSelected;

            return (
              <button
                key={distro.key}
                type="button"
                disabled={isDisabled}
                onClick={() => handleDistroToggle(distro.key)}
                className={`group text-left bg-gray-900/50 border rounded-2xl p-6 transition-all duration-200 ${
                  isSelected
                    ? "border-blue-500 bg-blue-950/25 cursor-pointer"
                    : isDisabled
                      ? "border-gray-800/70 opacity-45 cursor-not-allowed"
                      : "border-gray-800 hover:border-gray-600 hover:bg-gray-900/80 cursor-pointer"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3 min-w-0">
                    <DistroLogo distro={distro.key} size="sm" />
                    <h3 className="text-white text-lg font-semibold truncate">
                      {distro.name}
                    </h3>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "border-blue-500 bg-blue-500 text-white"
                        : "border-gray-600 group-hover:border-gray-400"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">Difficulty</span>
                    <span
                      className={`font-medium ${
                        distro.difficulty === "Beginner"
                          ? "text-green-400"
                          : distro.difficulty === "Intermediate"
                            ? "text-yellow-400"
                            : "text-red-400"
                      }`}
                    >
                      {distro.difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">Release</span>
                    <span className="text-gray-200">{distro.releaseModel}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">RAM</span>
                    <span className="text-gray-200">
                      {distro.systemRequirements.ram.split(",")[0]}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {distro.bestFor.slice(0, 3).map((use) => (
                    <span
                      key={use}
                      className="bg-gray-800/90 text-gray-300 px-2 py-0.5 rounded text-xs"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ComparisonTool;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";
import DistroLogo, { type DistroKey } from "./DistroLogo";

const QUICK_DISTROS: { key: DistroKey; label: string }[] = [
  { key: "ubuntu", label: "Ubuntu" },
  { key: "debian", label: "Debian" },
  { key: "fedora", label: "Fedora" },
  { key: "arch", label: "Arch" },
  { key: "centos", label: "CentOS / Rocky" },
  { key: "kali", label: "Kali" },
];

const TERMINAL_SAMPLES: {
  key: DistroKey;
  label: string;
  prompt: string;
  cmd: string;
  note: string;
}[] = [
  {
    key: "ubuntu",
    label: "Ubuntu",
    prompt: "user@ubuntu:~$",
    cmd: "sudo apt update && sudo apt upgrade -y",
    note: "Updates package lists and upgrades installed software",
  },
  {
    key: "fedora",
    label: "Fedora",
    prompt: "user@fedora:~$",
    cmd: "sudo dnf upgrade --refresh",
    note: "Refreshes metadata and upgrades all Fedora packages",
  },
  {
    key: "arch",
    label: "Arch",
    prompt: "user@arch:~$",
    cmd: "sudo pacman -Syu",
    note: "Syncs repositories and performs a full rolling upgrade",
  },
];

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const [activeSample, setActiveSample] = useState(0);
  const [copied, setCopied] = useState(false);

  const sample = TERMINAL_SAMPLES[activeSample];

  const scrollToIntro = () => {
    const introSection = document.querySelector("#intro");
    if (introSection) {
      introSection.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: "#intro" } });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sample.cmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-[#050507] min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-16"
    >
      {/* Masked dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(161, 161, 170, 0.18) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 42%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 42%, #000 35%, transparent 100%)",
        }}
      />

      {/* Subtle top ambient spotlight */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-gradient-to-b from-sky-500/12 via-blue-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
        {/* Main Heading (exact original text) */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] mb-6 bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent">
          Gateway to the Linux World
        </h1>

        {/* Subtext (exact original text) */}
        <p className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-9 leading-relaxed">
          Dvnux make Linux choice less overwhelming by helping you learn,
          compare, and{" "}
          <span className="text-white font-medium">
            choose your distro confidently
          </span>{" "}
          through a clean, fast, and intuitive way to explore Linux distros.
        </p>

        {/* Buttons (exact original text) */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12">
          <button
            type="button"
            onClick={scrollToIntro}
            className="w-full sm:w-auto bg-white text-zinc-950 px-8 py-3 rounded-xl font-semibold text-base hover:bg-zinc-200 transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(255,255,255,0.12)] cursor-pointer"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate("/learn")}
            className="w-full sm:w-auto bg-zinc-900/70 border border-zinc-800 text-white px-8 py-3 rounded-xl font-medium text-base hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-zinc-400" />
            Learn Linux
          </button>
        </div>

        {/* Interactive Mini Terminal Preview */}
        <div className="max-w-2xl mx-auto mb-12 rounded-2xl bg-zinc-950/90 border border-zinc-800/90 shadow-2xl shadow-black/60 overflow-hidden text-left backdrop-blur-sm">
          <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/70 border-b border-zinc-800/80">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            </div>
            <div className="flex items-center gap-1">
              {TERMINAL_SAMPLES.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveSample(idx);
                    setCopied(false);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    idx === activeSample
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 sm:px-5 py-4 flex items-center justify-between gap-3">
            <div className="min-w-0 overflow-x-auto">
              <code className="text-xs sm:text-sm font-mono whitespace-nowrap">
                <span className="text-emerald-400 mr-2">{sample.prompt}</span>
                <span className="text-zinc-100">{sample.cmd}</span>
              </code>
              <p className="text-xs text-zinc-500 mt-1.5">{sample.note}</p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy command"
              className="shrink-0 p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Quick Explore Distro Bar */}
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3.5">
            Quick Explore
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_DISTROS.map((distro) => (
              <button
                key={distro.key}
                type="button"
                onClick={() => navigate(`/distro?distro=${distro.key}`)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-950/80 border border-zinc-800/90 hover:border-zinc-600 hover:bg-zinc-900 text-zinc-300 hover:text-white text-xs sm:text-sm transition-all duration-200 cursor-pointer"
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

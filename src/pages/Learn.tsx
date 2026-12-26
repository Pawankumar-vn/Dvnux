import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  HardDrive,
  Laptop,
  MessageSquare,
  Terminal,
  Wrench,
} from "lucide-react";
import CopyCommand from "../components/CopyCommand";
import DistroLogo, { type DistroKey } from "../components/DistroLogo";

type CommandTab = "files" | "packages" | "system" | "network";

interface CommandItem {
  label: string;
  command: string;
}

const COMMAND_TABS: { key: CommandTab; label: string; items: CommandItem[] }[] =
  [
    {
      key: "files",
      label: "Files & Navigation",
      items: [
        { label: "List all files with details", command: "ls -la" },
        { label: "Print current directory", command: "pwd" },
        { label: "Move into a directory", command: "cd ~/Documents" },
        { label: "Create a folder", command: "mkdir -p projects/demo" },
        { label: "Copy a file", command: "cp source.txt backup.txt" },
        { label: "Move or rename a file", command: "mv old.txt new.txt" },
        { label: "Search text inside files", command: 'grep -rn "keyword" .' },
        { label: "View file contents", command: "cat filename.txt" },
        { label: "Delete a file carefully", command: "rm -i filename.txt" },
      ],
    },
    {
      key: "packages",
      label: "Package Managers",
      items: [
        {
          label: "Ubuntu / Debian — update system",
          command: "sudo apt update && sudo apt upgrade",
        },
        {
          label: "Ubuntu / Debian — install app",
          command: "sudo apt install git curl",
        },
        { label: "Fedora / Rocky — update system", command: "sudo dnf update" },
        {
          label: "Fedora / Rocky — install app",
          command: "sudo dnf install git curl",
        },
        { label: "Arch Linux — full update", command: "sudo pacman -Syu" },
        {
          label: "Arch Linux — install app",
          command: "sudo pacman -S git curl",
        },
      ],
    },
    {
      key: "system",
      label: "System & Processes",
      items: [
        { label: "Check disk space", command: "df -h" },
        { label: "Check folder size", command: "du -sh *" },
        { label: "Check RAM usage", command: "free -h" },
        { label: "Monitor running processes", command: "top" },
        { label: "Check OS & kernel version", command: "uname -a" },
        { label: "View systemd service status", command: "systemctl status ssh" },
      ],
    },
    {
      key: "network",
      label: "Permissions & Network",
      items: [
        { label: "Make a script executable", command: "chmod +x script.sh" },
        { label: "Show IP addresses", command: "ip a" },
        { label: "Test internet connection", command: "ping -c 4 8.8.8.8" },
        { label: "Download a file", command: "curl -O https://example.com/file" },
        { label: "Connect via SSH", command: "ssh user@hostname" },
        { label: "Check listening ports", command: "ss -tulnp" },
      ],
    },
  ];

const DISTRO_QUICK_LIST: {
  key: DistroKey;
  name: string;
  note: string;
  level: string;
}[] = [
  {
    key: "ubuntu",
    name: "Ubuntu",
    note: "Best starting point for desktops, coding & tutorials",
    level: "Beginner",
  },
  {
    key: "debian",
    name: "Debian",
    note: "Rock-solid stability for servers & long-term setups",
    level: "Intermediate",
  },
  {
    key: "fedora",
    name: "Fedora",
    note: "Modern desktop with fresh packages for developers",
    level: "Intermediate",
  },
  {
    key: "arch",
    name: "Arch Linux",
    note: "Build your own minimal system & learn Linux deeply",
    level: "Advanced",
  },
  {
    key: "centos",
    name: "CentOS / Rocky / Alma",
    note: "Enterprise RHEL-compatible server distributions",
    level: "Intermediate",
  },
  {
    key: "kali",
    name: "Kali Linux",
    note: "Security auditing & penetration testing toolkit",
    level: "Advanced",
  },
];

interface ResourceItem {
  name: string;
  desc: string;
  href: string;
}

const RESOURCE_GROUPS: {
  title: string;
  subtitle: string;
  icon: typeof BookOpen;
  links: ResourceItem[];
}[] = [
  {
    title: "Best Free Courses & Guides",
    subtitle: "Structured paths from beginner to confident user",
    icon: BookOpen,
    links: [
      {
        name: "Linux Journey",
        desc: "Friendly, bite-sized lessons for beginners",
        href: "https://linuxjourney.com/",
      },
      {
        name: "linuxcommand.org",
        desc: "Clear guide to mastering the Linux shell",
        href: "https://linuxcommand.org/lc3_learning_the_shell.php",
      },
      {
        name: "MIT Missing Semester",
        desc: "Shell, Git, scripting & developer tools",
        href: "https://missing.csail.mit.edu/",
      },
      {
        name: "Linux Foundation — Intro to Linux",
        desc: "Official free foundational course (LFS101)",
        href: "https://training.linuxfoundation.org/training/introduction-to-linux/",
      },
      {
        name: "freeCodeCamp Linux Course",
        desc: "Full beginner video course on YouTube",
        href: "https://www.youtube.com/watch?v=sWbUDq4S6Y8",
      },
    ],
  },
  {
    title: "Hands-On Practice",
    subtitle: "Learn faster by actually using the terminal",
    icon: Terminal,
    links: [
      {
        name: "OverTheWire: Bandit",
        desc: "Fun terminal wargame that teaches SSH & commands",
        href: "https://overthewire.org/wargames/bandit/",
      },
      {
        name: "ExplainShell",
        desc: "Paste any command to see what each flag does",
        href: "https://explainshell.com/",
      },
      {
        name: "Bash Guide for Beginners",
        desc: "Step-by-step introduction to shell scripting",
        href: "https://tldp.org/LDP/Bash-Beginners-Guide/html/",
      },
      {
        name: "Linux Survival",
        desc: "Interactive browser-based terminal practice",
        href: "https://linuxsurvival.com/",
      },
      {
        name: "DigitalOcean Tutorials",
        desc: "Practical server, Nginx, Docker & SSH guides",
        href: "https://www.digitalocean.com/community/tutorials",
      },
    ],
  },
  {
    title: "Installation & Essential Tools",
    subtitle: "Safely try, flash, install, and back up Linux",
    icon: Wrench,
    links: [
      {
        name: "Ventoy",
        desc: "Put multiple Linux ISOs on one bootable USB",
        href: "https://www.ventoy.net/",
      },
      {
        name: "balenaEtcher",
        desc: "Simple tool to flash ISOs to a USB drive",
        href: "https://etcher.balena.io/",
      },
      {
        name: "VirtualBox",
        desc: "Try any Linux distro inside Windows or macOS",
        href: "https://www.virtualbox.org/wiki/Downloads",
      },
      {
        name: "Flathub",
        desc: "Universal app store for desktop Linux apps",
        href: "https://flathub.org/",
      },
      {
        name: "Ubuntu Dual Boot Guide",
        desc: "Official guide for installing alongside Windows",
        href: "https://help.ubuntu.com/community/WindowsDualBoot",
      },
    ],
  },
  {
    title: "Official Docs & Wikis",
    subtitle: "Most accurate, up-to-date references",
    icon: HardDrive,
    links: [
      {
        name: "Arch Wiki",
        desc: "Best Linux reference on the web (useful on any distro)",
        href: "https://wiki.archlinux.org/",
      },
      {
        name: "Ubuntu Documentation",
        desc: "Official desktop and server documentation",
        href: "https://help.ubuntu.com/",
      },
      {
        name: "Fedora Documentation",
        desc: "Official guides for Workstation, Server & Silverblue",
        href: "https://docs.fedoraproject.org/",
      },
      {
        name: "Debian Handbook",
        desc: "Free comprehensive book on Debian administration",
        href: "https://debian-handbook.info/",
      },
      {
        name: "Rocky Linux Docs",
        desc: "Enterprise Linux installation & admin guides",
        href: "https://docs.rockylinux.org/",
      },
    ],
  },
  {
    title: "Communities & Help",
    subtitle: "Where to ask questions when you get stuck",
    icon: MessageSquare,
    links: [
      {
        name: "Ask Ubuntu",
        desc: "Q&A site for Ubuntu and Debian-based distros",
        href: "https://askubuntu.com/",
      },
      {
        name: "Unix & Linux Stack Exchange",
        desc: "High-quality answers across all Linux distros",
        href: "https://unix.stackexchange.com/",
      },
      {
        name: "Reddit — r/linux4noobs",
        desc: "Welcoming community for beginner questions",
        href: "https://www.reddit.com/r/linux4noobs/",
      },
      {
        name: "Fedora Discussion",
        desc: "Official Fedora community forum",
        href: "https://discussion.fedoraproject.org/",
      },
      {
        name: "LinuxQuestions.org",
        desc: "Long-running Linux troubleshooting forums",
        href: "https://www.linuxquestions.org/",
      },
    ],
  },
  {
    title: "Career & Certifications",
    subtitle: "Next steps for DevOps, cloud & sysadmin roles",
    icon: Compass,
    links: [
      {
        name: "Linux Foundation Certifications",
        desc: "LFCS and cloud-native certification tracks",
        href: "https://training.linuxfoundation.org/certification/",
      },
      {
        name: "Red Hat Certifications (RHCSA)",
        desc: "Industry-standard enterprise Linux credential",
        href: "https://www.redhat.com/en/services/certification",
      },
      {
        name: "roadmap.sh — Linux Roadmap",
        desc: "Visual skill path for mastering Linux",
        href: "https://roadmap.sh/linux",
      },
      {
        name: "Kali Linux Docs & Training",
        desc: "Official docs for cybersecurity & pentesting",
        href: "https://www.kali.org/docs/",
      },
      {
        name: "DistroWatch",
        desc: "Track releases and explore new Linux distros",
        href: "https://distrowatch.com/",
      },
    ],
  },
];

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState<CommandTab>("files");
  const currentTab =
    COMMAND_TABS.find((t) => t.key === activeTab) ?? COMMAND_TABS[0];

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="bg-black py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Learn Linux: Complete Guide
          </h1>
          <p className="text-gray-400 text-base sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            A practical roadmap with copyable commands, distro guides, and the
            most trusted free Linux resources in one place.
          </p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            <button
              type="button"
              onClick={() => scrollTo("#roadmap")}
              className="bg-white text-black px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Start Roadmap
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#commands")}
              className="border border-gray-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:border-gray-500 hover:bg-gray-900 transition-colors cursor-pointer"
            >
              Command Cheat Sheet
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#distros")}
              className="border border-gray-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:border-gray-500 hover:bg-gray-900 transition-colors cursor-pointer"
            >
              Explore Distros
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#resources")}
              className="border border-gray-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:border-gray-500 hover:bg-gray-900 transition-colors cursor-pointer"
            >
              Best Resources
            </button>
          </div>
        </div>
      </section>

      {/* Beginner Roadmap */}
      <section
        id="roadmap"
        className="bg-gray-900/50 border-y border-gray-800/80 py-14"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Laptop className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              4-Step Beginner Roadmap
            </h2>
          </div>
          <p className="text-gray-400 text-sm sm:text-base mb-8">
            New to Linux? Follow these four steps without rushing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Pick Your Distro",
                desc: "Start with Ubuntu or Fedora for desktops, or take our quick quiz.",
                action: (
                  <Link
                    to="/quiz"
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    Take the Quiz
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ),
              },
              {
                step: "02",
                title: "Try It Safely",
                desc: "Boot from a USB with Ventoy or test it inside VirtualBox first.",
                action: (
                  <a
                    href="https://www.virtualbox.org/wiki/Downloads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    Get VirtualBox
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ),
              },
              {
                step: "03",
                title: "Learn Core Commands",
                desc: "Practice files, permissions, and package updates in the terminal.",
                action: (
                  <button
                    type="button"
                    onClick={() => scrollTo("#commands")}
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium cursor-pointer"
                  >
                    Open Cheat Sheet
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ),
              },
              {
                step: "04",
                title: "Practice Hands-On",
                desc: "Play OverTheWire Bandit to build real confidence over SSH.",
                action: (
                  <a
                    href="https://overthewire.org/wargames/bandit/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    Start Bandit
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-black border border-gray-800 rounded-2xl p-5 flex flex-col"
              >
                <span className="text-xs font-mono text-gray-500 mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-white font-semibold text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
                  {item.desc}
                </p>
                {item.action}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Command Cheat Sheet */}
      <section id="commands" className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <Terminal className="w-5 h-5 text-green-400" />
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Command Cheat Sheet
                </h2>
              </div>
              <p className="text-gray-400 text-sm sm:text-base">
                Click any copy icon to copy commands straight to your clipboard.
              </p>
            </div>
            <a
              href="https://explainshell.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 inline-flex items-center gap-1.5 shrink-0"
            >
              Explain any command on ExplainShell
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-gray-900/70 border border-gray-800 rounded-xl mb-6">
            {COMMAND_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentTab.items.map((item) => (
              <CopyCommand
                key={item.command}
                label={item.label}
                command={item.command}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Explore Distros */}
      <section
        id="distros"
        className="bg-gray-900/50 border-y border-gray-800/80 py-14"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Distro Guides
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                Detailed overview, install steps, commands, and official links
                for each distro.
              </p>
            </div>
            <Link
              to="/"
              state={{ scrollTo: "#compare" }}
              className="text-sm text-blue-400 hover:text-blue-300 inline-flex items-center gap-1.5 shrink-0"
            >
              Compare Side by Side
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DISTRO_QUICK_LIST.map((distro) => (
              <Link
                key={distro.key}
                to={`/distro?distro=${distro.key}`}
                className="group bg-black border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition-all flex items-start gap-4"
              >
                <DistroLogo distro={distro.key} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-white font-semibold text-base truncate">
                      {distro.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-gray-500 shrink-0 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-2">
                    {distro.note}
                  </p>
                  <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">
                    {distro.level}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Resources */}
      <section id="resources" className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Curated Linux Resources
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Hand-picked free courses, docs, tools, and communities that
              actually help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESOURCE_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Icon className="w-4 h-4 text-blue-400 shrink-0" />
                    <h3 className="text-base font-semibold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-xs mb-5">{group.subtitle}</p>
                  <ul className="space-y-3.5">
                    {group.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block"
                        >
                          <div className="flex items-center gap-1.5 text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors">
                            <span>{link.name}</span>
                            <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
                          </div>
                          <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                            {link.desc}
                          </p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-900/50 border-t border-gray-800/80 py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Still unsure which distro to install?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-7">
            Answer 8 quick questions or compare popular distributions side by
            side.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/quiz"
              className="bg-white text-black px-7 py-3 rounded-lg font-medium text-sm sm:text-base hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-2"
            >
              Take the Distro Quiz
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/"
              state={{ scrollTo: "#compare" }}
              className="border border-gray-700 text-white px-7 py-3 rounded-lg font-medium text-sm sm:text-base hover:border-gray-500 hover:bg-gray-900 transition-colors text-center"
            >
              Compare Distros
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

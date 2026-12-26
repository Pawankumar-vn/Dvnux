import { Link } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";
import CopyCommand from "../components/CopyCommand";

interface LearnLink {
  name: string;
  href: string;
  external?: boolean;
}

export default function LearnPage() {
  const sections: { title: string; subtitle: string; links: LearnLink[] }[] = [
    {
      title: "Linux Distributions",
      subtitle: "Overview of popular distros",
      links: [
        { name: "Ubuntu", href: "/distro?distro=ubuntu" },
        { name: "Debian", href: "/distro?distro=debian" },
        { name: "Fedora", href: "/distro?distro=fedora" },
        { name: "Arch Linux", href: "/distro?distro=arch" },
        { name: "Kali Linux", href: "/distro?distro=kali" },
        { name: "CentOS / Rocky / AlmaLinux", href: "/distro?distro=centos" },
      ],
    },
    {
      title: "Basic Linux Commands",
      subtitle: "Essential commands every Linux user should know",
      links: [
        {
          name: "Navigation: ls, cd, pwd",
          href: "https://linuxcommand.org/lc3_lts0020.php",
          external: true,
        },
        {
          name: "File Operations: cp, mv, rm, touch, mkdir",
          href: "https://linuxcommand.org/lc3_lts0050.php",
          external: true,
        },
        {
          name: "Process & System: top, ps, kill, df, free",
          href: "https://linuxcommand.org/lc3_lts0100.php",
          external: true,
        },
      ],
    },
    {
      title: "Installation & Setup",
      subtitle: "Get Linux running on your system",
      links: [
        {
          name: "Install Linux in VirtualBox",
          href: "https://www.virtualbox.org/wiki/Downloads",
          external: true,
        },
        {
          name: "Install Ubuntu Desktop",
          href: "https://ubuntu.com/tutorials/install-ubuntu-desktop",
          external: true,
        },
        {
          name: "Dual Boot Setup",
          href: "https://help.ubuntu.com/community/WindowsDualBoot",
          external: true,
        },
      ],
    },
    {
      title: "Learning Resources",
      subtitle: "Comprehensive tutorials and courses",
      links: [
        {
          name: "Linux Journey",
          href: "https://linuxjourney.com/",
          external: true,
        },
        {
          name: "Linux Survival",
          href: "https://linuxsurvival.com/",
          external: true,
        },
        {
          name: "TutorialsPoint Linux Fundamentals",
          href: "https://www.tutorialspoint.com/unix/index.htm",
          external: true,
        },
        {
          name: "FreeCodeCamp Linux for Beginners",
          href: "https://www.youtube.com/watch?v=sWbUDq4S6Y8",
          external: true,
        },
        {
          name: "The Linux Foundation Training",
          href: "https://training.linuxfoundation.org/",
          external: true,
        },
      ],
    },
    {
      title: "Practice & Exercises",
      subtitle: "Hands-on learning and projects",
      links: [
        {
          name: "OverTheWire Bandit",
          href: "https://overthewire.org/wargames/bandit/",
          external: true,
        },
        {
          name: "DigitalOcean Tutorials",
          href: "https://www.digitalocean.com/community/tutorials",
          external: true,
        },
        {
          name: "Shell Scripting Tutorial",
          href: "https://www.shellscript.sh/",
          external: true,
        },
        {
          name: "Learning the Shell",
          href: "https://linuxcommand.org/lc3_learning_the_shell.php",
          external: true,
        },
      ],
    },
    {
      title: "Community & Help",
      subtitle: "Get help from the Linux community",
      links: [
        {
          name: "Ask Ubuntu",
          href: "https://askubuntu.com/",
          external: true,
        },
        {
          name: "LinuxQuestions.org",
          href: "https://www.linuxquestions.org/",
          external: true,
        },
        {
          name: "Reddit — r/linux4noobs",
          href: "https://www.reddit.com/r/linux4noobs/",
          external: true,
        },
        {
          name: "Arch Wiki — General Recommendations",
          href: "https://wiki.archlinux.org/title/General_recommendations",
          external: true,
        },
        {
          name: "Ubuntu Documentation",
          href: "https://help.ubuntu.com/",
          external: true,
        },
      ],
    },
  ];

  const scrollToResources = () => {
    document
      .querySelector("#resources")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Learn Linux: Beginner&apos;s Guide
          </h1>
          <p className="text-gray-400 text-base sm:text-xl mb-8 max-w-2xl mx-auto">
            Step-by-step tutorials, essential commands, and trusted resources to
            start your Linux journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              type="button"
              onClick={scrollToResources}
              className="bg-white text-black px-7 py-3 rounded-lg font-medium text-base hover:bg-gray-200 transition-colors duration-200 cursor-pointer"
            >
              Browse Resources
            </button>
            <Link
              to="/quiz"
              className="border border-gray-700 text-white px-7 py-3 rounded-lg font-medium text-base hover:border-gray-500 hover:bg-gray-900/80 transition-all duration-200 inline-flex items-center justify-center gap-2"
            >
              Take Distro Quiz
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-gray-900/50 border-y border-gray-800/80 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                What is Linux?
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">
                Linux is an open-source operating system kernel powering
                desktops, servers, cloud infrastructure, and embedded systems.
              </p>
              <a
                href="https://en.wikipedia.org/wiki/Linux"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-medium"
              >
                Wikipedia — Linux
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Why Learn Linux?
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">
                Essential for software development, server administration,
                DevOps, cloud engineering, and cybersecurity.
              </p>
              <a
                href="https://linuxfoundation.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-medium"
              >
                The Linux Foundation
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Commands Quick Reference */}
      <section className="bg-black pt-16 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Terminal className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-bold text-white">
              Essential Terminal Commands
            </h2>
          </div>
          <p className="text-gray-400 text-sm sm:text-base mb-6">
            Click any copy icon to grab everyday commands you&apos;ll use on
            almost every Linux distro.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <CopyCommand label="List files (including hidden)" command="ls -la" />
            <CopyCommand label="Show current directory" command="pwd" />
            <CopyCommand label="Create a new folder" command="mkdir my-folder" />
            <CopyCommand label="Search text in files" command='grep -rn "text" .' />
            <CopyCommand label="Check disk usage" command="df -h" />
            <CopyCommand label="Check memory usage" command="free -h" />
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section id="resources" className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <div
                key={section.title}
                className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <h3 className="text-lg font-semibold text-white mb-1.5">
                  {section.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{section.subtitle}</p>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm transition-colors"
                        >
                          <span>{link.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm transition-colors"
                        >
                          <span>{link.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-gray-900/50 border-t border-gray-800/80 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
            Next Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black rounded-2xl p-6 border border-gray-800">
              <h3 className="text-base font-semibold text-white mb-3">
                Advanced Topics
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://tldp.org/LDP/Bash-Beginners-Guide/html/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Bash Scripting Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.digitalocean.com/community/tutorials"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Server Administration
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <Link
                    to="/distro?distro=kali"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Security &amp; Pentesting
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="bg-black rounded-2xl p-6 border border-gray-800">
              <h3 className="text-base font-semibold text-white mb-3">
                Certifications
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://training.linuxfoundation.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Linux Foundation Certified
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.redhat.com/en/services/certification"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Red Hat Certification
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-black rounded-2xl p-6 border border-gray-800">
              <h3 className="text-base font-semibold text-white mb-3">
                Explore Dvnux
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/quiz"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Find Your Distro Quiz
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    state={{ scrollTo: "#compare" }}
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                  >
                    Compare Distributions
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

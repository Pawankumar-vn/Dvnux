import type React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DistroLogo, { type DistroKey } from "./DistroLogo";

const CardsSection: React.FC = () => {
  const navigate = useNavigate();

  const linuxDistros: { name: string; description: string; key: DistroKey }[] = [
    {
      name: "Ubuntu",
      description:
        "User-friendly and widely popular, ideal for desktops, servers, cloud computing, programming, and backed by a huge community.",
      key: "ubuntu",
    },
    {
      name: "Debian",
      description:
        "Stable and reliable foundation for many distros, excellent for servers, development, and long-term production environments.",
      key: "debian",
    },
    {
      name: "Fedora",
      description:
        "Cutting-edge, developer-focused Linux featuring the latest software and tight integration with Red Hat ecosystems.",
      key: "fedora",
    },
    {
      name: "Arch Linux",
      description:
        "Lightweight and highly customizable, preferred by users seeking full control, rolling updates, and deep Linux understanding.",
      key: "arch",
    },
    {
      name: "CentOS / Rocky / AlmaLinux",
      description:
        "Enterprise-grade stability built for servers, cloud deployments, enterprise apps, and long-term production reliability.",
      key: "centos",
    },
    {
      name: "Kali Linux",
      description:
        "Specialized distribution for cybersecurity, penetration testing, ethical hacking, digital forensics, and security research.",
      key: "kali",
    },
  ];

  return (
    <section id="cards" className="bg-black py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Popular Linux Distributions
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Explore the most popular Linux distributions and find the right fit
            for your workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {linuxDistros.map((distro) => (
            <button
              key={distro.key}
              type="button"
              onClick={() => navigate(`/distro?distro=${distro.key}`)}
              className="relative group text-left bg-gray-900/50 border border-gray-800 rounded-2xl p-6 sm:p-7 hover:border-gray-600 hover:bg-gray-900/80 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="mb-5 transition-transform duration-300 group-hover:scale-105 w-fit">
                <DistroLogo distro={distro.key} size="md" />
              </div>

              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="text-white text-xl font-semibold group-hover:text-gray-100 transition-colors">
                  {distro.name}
                </h3>
                <ArrowRight className="w-5 h-5 text-gray-500 shrink-0 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
              </div>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                {distro.description}
              </p>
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

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import DistroLogo, { type DistroKey } from "../components/DistroLogo";

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    scores: Partial<Record<DistroKey, number>>;
  }[];
}

interface DistroResult {
  key: DistroKey;
  name: string;
  score: number;
  tagline: string;
  description: string;
  features: string[];
  installationLink: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What will you primarily use Linux for?",
    options: [
      {
        text: "Desktop / Daily computing",
        scores: { ubuntu: 3, fedora: 2, debian: 1 },
      },
      {
        text: "Server / Web hosting",
        scores: { debian: 3, centos: 3, ubuntu: 1 },
      },
      {
        text: "Development / Programming",
        scores: { ubuntu: 2, fedora: 3, arch: 2 },
      },
      { text: "Security / Penetration testing", scores: { kali: 5 } },
      {
        text: "Learning Linux deeply",
        scores: { arch: 3, debian: 2, fedora: 1 },
      },
    ],
  },
  {
    id: 2,
    question: "What's your experience level with Linux?",
    options: [
      { text: "Complete beginner", scores: { ubuntu: 3, fedora: 1 } },
      {
        text: "Some experience",
        scores: { ubuntu: 2, fedora: 2, debian: 1 },
      },
      {
        text: "Intermediate user",
        scores: { fedora: 2, debian: 2, arch: 1 },
      },
      {
        text: "Advanced / Expert",
        scores: { arch: 3, debian: 2, centos: 1 },
      },
    ],
  },
  {
    id: 3,
    question: "Do you prefer stability or cutting-edge features?",
    options: [
      {
        text: "Maximum stability",
        scores: { debian: 3, centos: 3, ubuntu: 1 },
      },
      { text: "Balanced approach", scores: { ubuntu: 2, fedora: 1 } },
      { text: "Latest features", scores: { fedora: 3, arch: 2 } },
      { text: "Bleeding edge", scores: { arch: 3, fedora: 1 } },
    ],
  },
  {
    id: 4,
    question: "How important is community support to you?",
    options: [
      { text: "Very important", scores: { ubuntu: 3, fedora: 2, arch: 1 } },
      {
        text: "Somewhat important",
        scores: { debian: 2, ubuntu: 1, fedora: 1 },
      },
      { text: "I prefer documentation", scores: { arch: 2, debian: 1 } },
      {
        text: "I can figure things out myself",
        scores: { arch: 2, debian: 1 },
      },
    ],
  },
  {
    id: 5,
    question: "How much do you want to customize your system?",
    options: [
      {
        text: "Minimal — just works out of the box",
        scores: { ubuntu: 3, fedora: 1 },
      },
      {
        text: "Some customization",
        scores: { ubuntu: 1, fedora: 2, debian: 1 },
      },
      { text: "Significant customization", scores: { arch: 2, debian: 1 } },
      { text: "Complete control over everything", scores: { arch: 3 } },
    ],
  },
  {
    id: 6,
    question: "How important is security and privacy?",
    options: [
      {
        text: "Extremely important",
        scores: { kali: 2, debian: 2, arch: 1 },
      },
      { text: "Very important", scores: { debian: 2, fedora: 1, ubuntu: 1 } },
      { text: "Somewhat important", scores: { ubuntu: 1, fedora: 1 } },
      { text: "Standard security is fine", scores: { ubuntu: 2, fedora: 1 } },
    ],
  },
  {
    id: 7,
    question: "What kind of hardware are you using?",
    options: [
      { text: "Old / Low-spec computer", scores: { debian: 3, arch: 2 } },
      {
        text: "Average / Mid-range",
        scores: { ubuntu: 2, fedora: 2, debian: 1 },
      },
      {
        text: "Modern / High-performance",
        scores: { fedora: 2, ubuntu: 2, arch: 1 },
      },
      {
        text: "Server / Enterprise hardware",
        scores: { centos: 3, debian: 2 },
      },
    ],
  },
  {
    id: 8,
    question: "How do you prefer to install software?",
    options: [
      { text: "Graphical app store", scores: { ubuntu: 3, fedora: 2 } },
      {
        text: "Package manager commands",
        scores: { debian: 2, arch: 2, fedora: 1 },
      },
      { text: "Compile from source", scores: { arch: 3, debian: 1 } },
      {
        text: "Whatever works best",
        scores: { ubuntu: 1, fedora: 1, debian: 1 },
      },
    ],
  },
];

const DISTRO_RESULTS: Record<DistroKey, Omit<DistroResult, "score">> = {
  ubuntu: {
    key: "ubuntu",
    name: "Ubuntu",
    tagline: "The world's most popular Linux desktop",
    description:
      "Ubuntu is great for beginners and experienced users alike. It offers excellent hardware support, a user-friendly interface, and a massive community.",
    features: [
      "Beginner-friendly",
      "Excellent hardware support",
      "Large community",
      "Regular updates",
      "Graphical app store",
    ],
    installationLink: "https://ubuntu.com/tutorials/install-ubuntu-desktop",
  },
  debian: {
    key: "debian",
    name: "Debian",
    tagline: "The universal operating system",
    description:
      "Debian is renowned for its stability and serves as the foundation for many other distributions. Ideal for servers and users who value reliability.",
    features: [
      "Rock-solid stability",
      "Extensive package repository",
      "Free software focus",
      "Long-term support",
    ],
    installationLink: "https://www.debian.org/releases/stable/installmanual",
  },
  fedora: {
    key: "fedora",
    name: "Fedora",
    tagline: "Innovation, freedom, and features",
    description:
      "Fedora provides cutting-edge features and the latest software. Ideal for developers and users who want modern Linux technologies.",
    features: [
      "Latest software",
      "Strong security",
      "Developer-friendly",
      "Red Hat backing",
      "Innovation focus",
    ],
    installationLink:
      "https://docs.fedoraproject.org/en-US/fedora/latest/install-guide/",
  },
  arch: {
    key: "arch",
    name: "Arch Linux",
    tagline: "A simple, lightweight distribution",
    description:
      "Arch Linux is for users who want complete control over their system. It follows a rolling release model with minimal bloat.",
    features: [
      "Highly customizable",
      "Rolling release",
      "Minimal base system",
      "Excellent documentation",
      "DIY approach",
    ],
    installationLink: "https://wiki.archlinux.org/title/Installation_guide",
  },
  centos: {
    key: "centos",
    name: "CentOS / Rocky / AlmaLinux",
    tagline: "Enterprise-class Linux distributions",
    description:
      "Built for servers and enterprise environments, providing long-term stability and Red Hat Enterprise Linux compatibility.",
    features: [
      "Enterprise-grade",
      "Long-term support",
      "Server optimized",
      "Red Hat compatible",
      "Production ready",
    ],
    installationLink: "https://rockylinux.org/download",
  },
  kali: {
    key: "kali",
    name: "Kali Linux",
    tagline: "The most advanced penetration testing distribution",
    description:
      "Kali Linux is designed for cybersecurity professionals, ethical hackers, and penetration testers with hundreds of security tools pre-installed.",
    features: [
      "Security tools included",
      "Penetration testing",
      "Digital forensics",
      "Active updates",
      "Specialized toolkit",
    ],
    installationLink: "https://www.kali.org/get-kali/",
  },
};

const INITIAL_SCORES: Record<DistroKey, number> = {
  ubuntu: 0,
  debian: 0,
  fedora: 0,
  arch: 0,
  centos: 0,
  kali: 0,
};

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedHistory, setSelectedHistory] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const computeScores = (history: number[]): Record<DistroKey, number> => {
    const totals: Record<DistroKey, number> = { ...INITIAL_SCORES };
    history.forEach((optionIdx, qIdx) => {
      const opt = QUESTIONS[qIdx]?.options[optionIdx];
      if (!opt) return;
      (Object.entries(opt.scores) as [DistroKey, number][]).forEach(
        ([distro, points]) => {
          totals[distro] += points;
        }
      );
    });
    return totals;
  };

  const handleAnswer = (optionIndex: number) => {
    const updated = [...selectedHistory.slice(0, currentQuestion), optionIndex];
    setSelectedHistory(updated);

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResults(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedHistory([]);
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scores = computeScores(selectedHistory);
  const totalScore = Object.values(scores).reduce((sum, n) => sum + n, 0) || 1;

  const results: DistroResult[] = (
    Object.entries(scores) as [DistroKey, number][]
  )
    .map(([key, score]) => ({
      ...DISTRO_RESULTS[key],
      score,
    }))
    .sort((a, b) => b.score - a.score)
    .filter((result) => result.score > 0);

  const topResult = results[0];
  const secondResult = results[1];

  if (showResults && topResult) {
    return (
      <div className="min-h-screen bg-black">
        <section className="bg-black py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
              Your Recommended Linux Distro
            </h1>
            <p className="text-gray-400 text-base sm:text-lg">
              Based on your answers, here&apos;s the best match for you.
            </p>
          </div>
        </section>

        <section className="bg-gray-900/50 border-y border-gray-800/80 py-14">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-black rounded-2xl p-8 sm:p-10 border border-gray-800">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-6">
                  <DistroLogo distro={topResult.key} size="xl" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {topResult.name}
                </h2>
                <p className="inline-flex items-center px-3 py-1 rounded-full bg-green-950/70 border border-green-700/40 text-green-300 text-xs font-medium mb-4 tabular-nums">
                  {Math.min(
                    99,
                    Math.round((topResult.score / (totalScore * 0.45)) * 100)
                  )}
                  % Match
                </p>
                <p className="text-lg text-gray-300 mb-4">
                  {topResult.tagline}
                </p>
                <p className="text-gray-400 text-base leading-relaxed max-w-xl mx-auto">
                  {topResult.description}
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Why It Suits You
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {topResult.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <div className="w-2 h-2 bg-green-500 rounded-full shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={topResult.installationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black px-7 py-3 rounded-lg font-medium text-base hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Installation Guide
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to={`/distro?distro=${topResult.key}`}
                  className="border border-gray-700 text-white px-7 py-3 rounded-lg font-medium text-base hover:border-gray-500 hover:bg-gray-900 transition-colors text-center"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </section>

        {secondResult && (
          <section className="bg-black py-14">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-xl font-bold text-white mb-6 text-center">
                Alternative Recommendation
              </h2>
              <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 flex flex-col sm:flex-row items-center gap-6">
                <DistroLogo distro={secondResult.key} size="lg" />
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-semibold text-white mb-1.5">
                    {secondResult.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">
                    {secondResult.tagline}
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm">
                    <a
                      href={secondResult.installationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                    >
                      Installation Guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      to={`/distro?distro=${secondResult.key}`}
                      className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="bg-gray-900/50 border-t border-gray-800/80 py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">
              Continue Your Linux Journey
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <Link
                to="/learn"
                className="bg-black rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors text-center"
              >
                <h3 className="text-base font-semibold text-white mb-1.5">
                  Learn Linux
                </h3>
                <p className="text-gray-400 text-sm">
                  Beginner guides and resources
                </p>
              </Link>
              <Link
                to="/"
                state={{ scrollTo: "#compare" }}
                className="bg-black rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors text-center"
              >
                <h3 className="text-base font-semibold text-white mb-1.5">
                  Compare Distros
                </h3>
                <p className="text-gray-400 text-sm">
                  Side-by-side feature comparison
                </p>
              </Link>
              <button
                type="button"
                onClick={resetQuiz}
                className="bg-black rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-colors text-center cursor-pointer flex flex-col items-center"
              >
                <h3 className="text-base font-semibold text-white mb-1.5 inline-flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </h3>
                <p className="text-gray-400 text-sm">
                  Try again with different answers
                </p>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <section className="bg-black py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Find the Best Linux Distro for You
          </h1>
          <p className="text-gray-400 text-base sm:text-lg mb-8">
            Answer a few quick questions and we&apos;ll recommend the distro
            that fits your workflow.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
            <span className="tabular-nums">
              Question {currentQuestion + 1} of {QUESTIONS.length}
            </span>
            <div className="w-36 bg-gray-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900/50 border-t border-gray-800/80 py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black rounded-2xl p-6 sm:p-10 border border-gray-800">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-7 text-center">
              {QUESTIONS[currentQuestion].question}
            </h2>

            <div className="space-y-3">
              {QUESTIONS[currentQuestion].options.map((option, index) => (
                <button
                  key={option.text}
                  type="button"
                  onClick={() => handleAnswer(index)}
                  className="w-full bg-gray-900/70 border border-gray-800 rounded-xl p-4 sm:p-5 text-left hover:border-blue-500/60 hover:bg-gray-900 transition-all duration-200 group cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-5 h-5 border-2 border-gray-600 rounded-full group-hover:border-blue-500 transition-colors flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 bg-transparent group-hover:bg-blue-500 rounded-full transition-colors" />
                    </div>
                    <span className="text-gray-100 text-base sm:text-lg">
                      {option.text}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {currentQuestion > 0 && (
              <div className="mt-6 pt-5 border-t border-gray-800/80 flex justify-start">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous Question
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

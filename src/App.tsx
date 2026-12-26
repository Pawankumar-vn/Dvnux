import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import HeroSection from "./components/hero-section";
import LinuxIntroSection from "./components/Linux-intro-section";
import ComparisonTool from "./components/Comparison-tool";
import Footer from "./components/Footer";
import CardsSection from "./components/CardsSection";

import Distro from "./pages/Distro";
import Quiz from "./pages/Quiz";
import LearnPage from "./pages/Learn";
import NotFoundPage from "./pages/NotFound";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 flex flex-col">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <LinuxIntroSection />
                <CardsSection />
                <div id="compare">
                  <ComparisonTool />
                </div>
              </>
            }
          />
          <Route path="/distro" element={<Distro />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

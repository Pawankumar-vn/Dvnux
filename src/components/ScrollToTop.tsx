import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface LocationState {
  scrollTo?: string;
}

export default function ScrollToTop() {
  const { pathname, search, hash, state } = useLocation();

  useEffect(() => {
    const target = (state as LocationState | null)?.scrollTo || hash;

    if (target) {
      const timer = window.setTimeout(() => {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, search, hash, state]);

  return null;
}

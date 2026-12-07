import { useEffect, useState } from "react";
import FeedPage from "./pages/FeedPage";
import NotFoundPage from "./pages/NotFoundPage";

function isHomePath(pathname) {
  return pathname === "/" || pathname === "/index.html";
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateHome = () => {
    if (!isHomePath(window.location.pathname)) {
      window.history.pushState({}, "", "/");
    }
    setPathname("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isHomePath(pathname)) {
    return <NotFoundPage pathname={pathname} onNavigateHome={navigateHome} />;
  }

  return <FeedPage onNavigateHome={navigateHome} />;
}

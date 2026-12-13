import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { NavigationBar } from "./components/NavigationBar";
import { PageErrorBoundary } from "./components/PageErrorBoundary";
import { Preloader } from "./components/Preloader";
import { ScrollToTop } from "./components/ScrollToTop";
import { PRELOADER_DURATION_MS } from "./config/constants";
import { AboutPage } from "./pages/about/AboutPage";
import { HomePage } from "./pages/home/HomePage";
import { ProjectsPage } from "./pages/projects/ProjectsPage";
import { ROUTES } from "./routes";

const ParticleBackground = lazy(() =>
  import("./components/ParticleBackground").then((module) => ({
    default: module.ParticleBackground,
  })),
);
const ResumePage = lazy(() =>
  import("./pages/resume/ResumePage").then((module) => ({
    default: module.ResumePage,
  })),
);

/** The application shell: preloader, particle layer, header, and page area. */
export function App() {
  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), PRELOADER_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader visible={loading} />
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      <div className={loading ? "app app--loading" : "app"}>
        <header>
          <NavigationBar />
        </header>
        <ScrollToTop />
        <main>
          <PageErrorBoundary resetKey={pathname}>
            <Suspense fallback={null}>
              <Routes>
                <Route path={ROUTES.home} element={<HomePage />} />
                <Route path={ROUTES.about} element={<AboutPage />} />
                <Route path={ROUTES.projects} element={<ProjectsPage />} />
                <Route path={ROUTES.resume} element={<ResumePage />} />
                <Route
                  path="*"
                  element={<Navigate to={ROUTES.home} replace />}
                />
              </Routes>
            </Suspense>
          </PageErrorBoundary>
        </main>
      </div>
    </>
  );
}

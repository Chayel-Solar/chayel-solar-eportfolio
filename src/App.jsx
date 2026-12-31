import { useEffect } from "react";

import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router";

import "./App.css";
import "./Notebook.css";

import RoseChart from "./RoseChart";
import Trips from "./Trips";
import Research, { ProjectPage } from "./Research";

import * as PortfolioPages from "./PortfolioPages";

import {
  ArtPage,
  AboutPage,
} from "./CreativePages";


// SCROLL TO TOP WHEN CHANGING PAGES

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}


// NAVIGATION

function Navigation() {
  return (
    <header className="site-header">
      <nav className="navbar">

        <Link to="/" className="site-logo">
          Chayel Solar
        </Link>

        <div className="nav-links">

          <NavLink to="/travel">
            Travel
          </NavLink>

          <NavLink to="/research">
            Research
          </NavLink>

          <NavLink to="/writing">
            Writing
          </NavLink>

          <NavLink to="/art">
            Art & Design
          </NavLink>

          <NavLink to="/experience">
            Experience
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

        </div>
      </nav>
    </header>
  );
}


// HOMEPAGE

function Home() {
  return (
    <main className="home-page">

      <section className="hero">

        <div className="hero-text hero-content">

          <p className="eyebrow hero-label">
            DATA SCIENCE / BIOINFORMATICS /
            MACHINE LEARNING
          </p>

          <h1 className="hero-title">
            Chayel <em>Solar.</em>
          </h1>

          <h2 className="hero-subtitle">
            Understanding the patterns of life.
          </h2>

          <p className="hero-description">
            Exploring the intersection of nature,
            computation, and humanity.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <Link to="/research" className="hero-button">
              Explore my research ↓
            </Link>

            <a
              href={`${import.meta.env.BASE_URL}documents/resume.pdf`}
              download="Chayel-Solar-Resume.pdf"
              className="hero-button"
            >
              Download Résumé ↓
            </a>
          </div>

        </div>

        <div className="hero-visual">
          <RoseChart />
        </div>

      </section>

      <Research />

    </main>
  );
}


// WRITING AND EXPERIENCE PAGES

function ExistingPortfolioPage({ page }) {
  const SpecificPage =
    page === "writing"
      ? PortfolioPages.WritingPage
      : PortfolioPages.ExperiencePage;

  if (SpecificPage) {
    return <SpecificPage />;
  }

  const PortfolioPage =
    PortfolioPages.PortfolioPage ||
    PortfolioPages.default;

  if (PortfolioPage) {
    return (
      <PortfolioPage
        page={page}
        type={page}
        section={page}
        title={
          page === "writing"
            ? "Writing & Authorship"
            : "Experience & Leadership"
        }
      />
    );
  }

  return (
    <main className="portfolio-page">
      <Link to="/">← Home</Link>

      <h1>
        {page === "writing"
          ? "Writing & Authorship"
          : "Experience & Leadership"}
      </h1>
    </main>
  );
}


// FOOTER

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-content">

        <div>
          <h3>Chayel Solar</h3>

          <p>
            Data Science · Bioinformatics · Machine Learning
          </p>
        </div>

        <div className="footer-links">

          <a
            href="https://github.com/Chayel-Solar"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/chayelrssolar/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <Link to="/about">
            About
          </Link>

        </div>

      </div>

      <p className="footer-copyright">
        © {new Date().getFullYear()} Chayel Solar
      </p>

    </footer>
  );
}


// PAGE ROUTING

function App() {
  return (
    <HashRouter>

      <ScrollToTop />

      <Navigation />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/travel"
          element={<Trips />}
        />

        <Route
          path="/research"
          element={<Research />}
        />

        <Route
          path="/research/:id"
          element={<ProjectPage />}
        />

        <Route
          path="/writing"
          element={
            <ExistingPortfolioPage page="writing" />
          }
        />

        <Route
          path="/art"
          element={<ArtPage />}
        />

        <Route
          path="/experience"
          element={
            <ExistingPortfolioPage page="experience" />
          }
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />

      </Routes>

      <Footer />

    </HashRouter>
  );
}

export default App;
import { useRef } from "react";
import { Link, useParams } from "react-router";
import { projects } from "./projects";
import "./Research.css";

function assetUrl(path) {
  if (!path) return "";

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

function ProjectCard({ project }) {
  return (
    <Link
      to={`/research/${project.id}`}
      className="project-card"
    >
      <span className="project-field">
        {project.field}
      </span>

      <div
        className={`card-visual ${
          project.imageType === "icon" ? "icon-visual" : ""
        }`}
      >
        {project.image ? (
          <img
            src={assetUrl(project.image)}
            alt={project.imageAlt || project.title}
            loading="lazy"
          />
        ) : (
          <div className="card-metric">
            <strong>{project.metric}</strong>
            <span>{project.metricLabel}</span>
          </div>
        )}
      </div>

      {project.image && (
        <div className="card-image-metric">
          {project.metric} · {project.metricLabel}
        </div>
      )}

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-card-footer">
        <span>{project.status}</span>

        <span className="case-study-link">
          {project.comingSoon ? "Preview" : "Case study"} ↗
        </span>
      </div>
    </Link>
  );
}

export default function Research() {
  const carouselRef = useRef(null);

  function scrollProjects(direction) {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard =
      carousel.querySelector(".project-card");

    const gap =
      parseFloat(getComputedStyle(carousel).columnGap) || 24;

    const distance = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : 360;

    carousel.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <section id="research" className="research-section">

      <div className="research-heading">

        <div>
          <h2>Research &amp; Projects</h2>

          <p>
            Exploring the relationships between computation,
            human health, society, and the natural world.
          </p>
        </div>

        <div className="carousel-controls">

          <button
            type="button"
            aria-label="Previous project"
            onClick={() => scrollProjects(-1)}
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Next project"
            onClick={() => scrollProjects(1)}
          >
            →
          </button>

        </div>

      </div>

      <div
        className="project-carousel"
        ref={carouselRef}
        aria-label="Research projects"
        role="region"
        tabIndex={0}
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

      <div className="carousel-bottom">

        <span>Scroll to explore →</span>

        <Link to="/research">
          All research &amp; projects ↗
        </Link>

      </div>

    </section>
  );
}

export function ProjectPage() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === id
  );

  if (!project) {
    return (
      <main className="project-page">
        <h1>Project not found.</h1>

        <Link to="/research">
          ← Back to research
        </Link>
      </main>
    );
  }

  const projectIndex = projects.indexOf(project);

  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  return (
    <main className="project-page">

      <Link
        to="/research"
        className="project-back"
      >
        ← All research &amp; projects
      </Link>

      <header className="case-header">

        <div className="case-heading">

          <span className="case-field">
            {project.field}
          </span>

          <h1>{project.title}</h1>

          <p className="case-subtitle">
            {project.subtitle}
          </p>

          <p className="case-intro">
            {project.overview}
          </p>

          <span className="case-status">
            {project.status}
          </span>

        </div>

        <div className="case-header-visual">

          {project.image ? (
            <div
              className={`case-image ${
                project.imageType === "icon"
                  ? "case-icon"
                  : ""
              }`}
            >
              <img
                src={assetUrl(project.image)}
                alt={project.imageAlt || project.title}
              />
            </div>
          ) : (
            <div className="case-featured-metric">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </div>
          )}

        </div>

      </header>

      {project.resources?.length > 0 && (
        <div className="case-resources">

          {project.resources.map((resource) => (
            <a
              key={resource.label}
              href={assetUrl(resource.url)}
              target={resource.download ? undefined : "_blank"}
              rel={
                resource.download
                  ? undefined
                  : "noopener noreferrer"
              }
              download={resource.download || undefined}
              className="case-resource-button"
            >
              {resource.label} ↗
            </a>
          ))}

        </div>
      )}

      {project.stats?.length > 0 && (
        <section className="case-stats">

          {project.stats.map((stat) => (
            <div
              className="case-stat"
              key={stat.label}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}

        </section>
      )}

      <div className="case-content">

        <section className="case-section">

          <h2>
            {project.comingSoon
              ? "Planned methodology"
              : "Methodology"}
          </h2>

          <ul className="case-list">
            {project.methods.map((method) => (
              <li key={method}>
                {method}
              </li>
            ))}
          </ul>

        </section>

        {project.findings?.length > 0 && (
          <section className="case-section">

            <h2>Key findings</h2>

            <ul className="case-list">
              {project.findings.map((finding) => (
                <li key={finding}>
                  {finding}
                </li>
              ))}
            </ul>

          </section>
        )}

        {project.extra && (
          <section className="case-section case-extra">

            <h2>{project.extra.title}</h2>

            <p>{project.extra.description}</p>

          </section>
        )}

        <section className="case-section">

          <h2>Tools &amp; technologies</h2>

          <div className="case-tools">

            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}

          </div>

        </section>

        {project.note && (
          <aside className="research-note">

            <h3>Research considerations</h3>

            <p>{project.note}</p>

          </aside>
        )}

      </div>

      <footer className="case-navigation">

        <Link to="/research">
          ← All projects
        </Link>

        <Link to={`/research/${nextProject.id}`}>
          <span>Next project</span>
          {nextProject.title} →
        </Link>

      </footer>

    </main>
  );
}
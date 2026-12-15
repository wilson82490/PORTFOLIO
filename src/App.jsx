import { useEffect, useMemo, useState } from "react";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import petMatPreview from "./assets/projects/petmat.jpg";
import stageSpotPreview from "./assets/projects/stagespot.jpg";
import vinylStorePreview from "./assets/projects/vinyl-store.jpg";
import newCompaniesPreview from "./assets/projects/new-companies.jpg";
import { translations } from "./translations";

const skills = ["React", "Node.js", "Express", "JavaScript", "API REST"];

const projects = [
  {
    id: "petmat",
    kind: "Web",
    image: petMatPreview,
    link: "https://www.petmat.app/en"
  },
  {
    id: "stagespot",
    kind: "Web",
    image: stageSpotPreview,
    link: "https://stagespot-two.vercel.app/"
  },
  {
    id: "vinyl",
    year: "2025",
    kind: "Fullstack",
    image: vinylStorePreview,
    stack: ["React", "Node", "Express", "CSS"],
    link: "https://stupendous-souffle-aca0cc.netlify.app/vinilos"
  },
  {
    id: "companies",
    kind: "Web",
    image: newCompaniesPreview,
    link: "https://www.nuevasempresas.es/empresas"
  }
];

const githubLinks = [
  {
    label: "Backend",
    url: "https://github.com/wilson82490/backend-proyecto-tienda-de-vinilos-vincenzo2"
  },
  {
    label: "Frontend",
    url: "https://github.com/wilson82490/frontend-proyecto-tienda-de-vinilos-vincenzo2"
  }
];

const terminalLinks = [
  { label: "github", url: "https://github.com/wilson82490", icon: faGithub },
  { label: "linkedin", url: "https://www.linkedin.com/in/vincenzo-acconcia", icon: faLinkedin }
];

function BrandIcon({ icon }) {
  const [width, height, , , path] = icon.icon;

  return (
    <svg className="brand-icon" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path fill="currentColor" d={path} />
    </svg>
  );
}

function App() {
  const [language, setLanguage] = useState("es");
  const [activeKind, setActiveKind] = useState("all");
  const [activeTerminal, setActiveTerminal] = useState("about");
  const [typed, setTyped] = useState("");
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]').content = t.pageDescription;
    document.querySelector('meta[property="og:title"]').content = t.pageTitle;
    document.querySelector('meta[property="og:description"]').content = t.pageDescription;
    document.querySelector('meta[property="og:image:alt"]').content = t.imageDescription;
  }, [language, t]);

  useEffect(() => {
    const words = t.words;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    setTyped("");

    const tick = () => {
      const currentWord = words[wordIndex];

      if (deleting) {
        charIndex -= 1;
      } else {
        charIndex += 1;
      }

      const safeIndex = Math.max(0, Math.min(charIndex, currentWord.length));
      setTyped(currentWord.slice(0, safeIndex));

      if (!deleting && safeIndex === currentWord.length) {
        deleting = true;
        return;
      }

      if (deleting && safeIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    };

    const intervalId = setInterval(tick, 280);
    return () => clearInterval(intervalId);
  }, [t]);

  const filteredProjects = useMemo(() => {
    if (activeKind === "all") {
      return projects;
    }
    return projects.filter((project) => project.kind === activeKind);
  }, [activeKind]);

  return (
    <>
      <div className="mesh mesh-a" aria-hidden="true" />
      <div className="mesh mesh-b" aria-hidden="true" />

      <header className="site-header">
        <a href="#inicio" className="brand">
          VA
        </a>
        <nav>
          <a href="#inicio">{t.home}</a>
          <a href="#proyectos">{t.portfolio}</a>
          <a href="https://github.com/wilson82490" target="_blank" rel="noreferrer">
            <BrandIcon icon={faGithub} />
            GitHub
          </a>
          <a href="#contacto">{t.contact}</a>
        </nav>
        <label className="language-picker">
          <span>{t.language}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="es" lang="es">Español</option>
            <option value="en" lang="en">English</option>
          </select>
        </label>
      </header>

      <main>
        <section id="inicio" className="hero section reveal">
          <div className="hero-copy">
            <p className="kicker">{t.role}</p>
            <h1>
              {t.heroPrefix} <span>{typed}</span>
              <span className="caret" aria-hidden="true">
                |
              </span>
            </h1>
            <p className="lead">{t.lead}</p>
            <div className="hero-cta">
              <a href="#proyectos" className="btn btn-primary">
                {t.viewPortfolio}
              </a>
              <a
                href="https://github.com/wilson82490?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <BrandIcon icon={faGithub} />
                {t.repositories}
              </a>
            </div>
            <ul className="skills" aria-label={t.skillsLabel}>
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <aside className="terminal-card" aria-label={t.terminalLabel}>
            <div className="terminal-top">
              <span />
              <span />
              <span />
              <p>{t.profile}</p>
            </div>
            <div className="terminal-tabs">
              {Object.entries(t.terminalTabs).map(([id, label]) => (
                <button
                  key={id}
                  className={id === activeTerminal ? "is-active" : ""}
                  onClick={() => setActiveTerminal(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> {t.profile} --{t.terminalTabs[activeTerminal]}
              </p>
              {activeTerminal === "contact" ? (
                <>
                  <p>{t.terminalLines.email}: vincenzo.acconcia@gmail.com</p>
                  {terminalLinks.map((line) => (
                    <p key={line.label}>
                      {line.label}:{" "}
                      <a href={line.url} target="_blank" rel="noreferrer">
                        <BrandIcon icon={line.icon} />
                        {line.url.replace("https://", "")}
                      </a>
                    </p>
                  ))}
                  <p>{t.terminalLines.status}</p>
                </>
              ) : (
                t.terminalLines[activeTerminal].map((line) => <p key={line}>{line}</p>)
              )}
            </div>
          </aside>
        </section>

        <section id="proyectos" className="section reveal">
          <div className="section-head">
            <p className="kicker">{t.portfolio}</p>
            <h2>{t.projectsTitle}</h2>
          </div>

          <div className="filters" role="group" aria-label={t.projectFilter}>
            {["all", "Frontend", "Fullstack", "Web"].map((kind) => (
              <button
                key={kind}
                className={kind === activeKind ? "chip active" : "chip"}
                aria-pressed={kind === activeKind}
                onClick={() => setActiveKind(kind)}
              >
                {kind === "all" ? t.all : kind}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article className="card" key={project.id}>
                <img
                  className="project-preview"
                  src={project.image}
                  alt={t.screenshot(t.projects[project.id].title)}
                  loading="lazy"
                />
                <div className="card-head">
                  <p>{project.kind}</p>
                  {project.year && <span>{project.year}</span>}
                </div>
                <h3>{t.projects[project.id].title}</h3>
                <p>{t.projects[project.id].summary}</p>
                {project.stack && (
                  <ul className="stack-list" aria-label={t.projectStack(t.projects[project.id].title)}>
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <div className="meta">
                  <strong>{t.projects[project.id].impact}</strong>
                </div>
                {project.link ? (
                  <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                    {t.viewProject}
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="servicios" className="section services-wrap reveal">
          <div className="section-head">
            <p className="kicker">{t.services}</p>
            <h2>{t.servicesTitle}</h2>
          </div>
          <div className="services-panel">
            {t.serviceItems.map((service) => (
              <p key={service}>{service}</p>
            ))}
          </div>
        </section>

        <section id="github" className="section github reveal">
          <div className="section-head">
            <p className="kicker">GitHub</p>
            <h2>{t.repositories}</h2>
          </div>
          <div className="github-list">
            {githubLinks.map((repo) => (
              <a key={repo.label} href={repo.url} target="_blank" rel="noreferrer" className="github-link">
                <span>
                  <BrandIcon icon={faGithub} />
                  {repo.label}
                </span>
                <small>{repo.url.replace("https://github.com/", "")}</small>
              </a>
            ))}
          </div>
        </section>

        <section id="contacto" className="section contact reveal">
          <p className="kicker">{t.contact}</p>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactDescription}</p>
          <div className="contact-actions">
            <a className="btn btn-primary" href="mailto:viacc1720@gmail.com">
              viacc1720@gmail.com
            </a>
            <a className="btn btn-secondary" href="tel:634420264">
              634420264
            </a>
            <a className="btn btn-secondary" href="https://www.linkedin.com/in/vincenzo-acconcia" target="_blank" rel="noreferrer">
              <BrandIcon icon={faLinkedin} />
              LinkedIn
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;

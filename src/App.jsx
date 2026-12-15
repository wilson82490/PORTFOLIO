import { useEffect, useMemo, useState } from "react";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const skills = ["React", "Node.js", "Express", "JavaScript", "API REST"];

const projects = [
  {
    title: "PetMat",
    kind: "Web",
    summary:
      "Plataforma educativa para niños de primaria con ejercicios de matemáticas, exploradores interactivos, juegos y una mascota que crece con cada actividad.",
    impact: "Aprendizaje interactivo",
    link: "https://www.petmat.app/en"
  },
  {
    title: "StageSpot",
    kind: "Web",
    summary:
      "Plataforma para reservar por horas salas de ensayo, galerías y pequeños teatros.",
    impact: "Reserva de espacios",
    link: "https://stagespot-two.vercel.app/"
  },
  {
    title: "Tienda de Vinilos",
    year: "2025",
    kind: "Fullstack",
    summary:
      "Catálogo de vinilos con experiencia de compra clara, filtros, detalle de producto y una arquitectura frontend/backend coordinada.",
    stack: ["React", "Node", "Express", "CSS"],
    impact: "Catálogo completo",
    link: "https://stupendous-souffle-aca0cc.netlify.app/vinilos"
  },
  {
    title: "Dashboard de ventas",
    year: "2025",
    kind: "Frontend",
    summary:
      "Panel para visualizar métricas clave, ventas y comportamiento del cliente con una interfaz limpia y funcional.",
    stack: ["React", "Charts", "UX"],
    impact: "UX enfocada en datos"
  },
  {
    title: "Marketplace de productos",
    year: "2024",
    kind: "Fullstack",
    summary:
      "Solución de ecommerce con flujo de compra simple, visualización de catálogo y estructura escalable para crecimiento.",
    stack: ["React", "Node", "API"],
    impact: "Arquitectura escalable"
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

const services = [
  "Desarrollo frontend claro y usable",
  "Integración de APIs y lógica de negocio",
  "Diseño de interfaces funcionales y modernas",
  "Optimización de experiencia de compra y navegación"
];

const terminalViews = [
  {
    label: "about",
    lines: [
      "nombre: Vincenzo Acconcia",
      "rol: web developer",
      "base: Barcelona",
      "foco: producto y performance"
    ]
  },
  {
    label: "stack",
    lines: [
      "frontend: react, javascript, css",
      "backend: node, express, api",
      "tooling: vite, git, github",
      "objetivo: productos utiles y claros"
    ]
  },
  {
    label: "contact",
    lines: [
      "email: vincenzo.acconcia@gmail.com",
      {
        label: "github",
        url: "https://github.com/wilson82490",
        icon: faGithub
      },
      {
        label: "linkedin",
        url: "https://www.linkedin.com/in/vincenzo-acconcia",
        icon: faLinkedin
      },
      "status: disponible para nuevos proyectos"
    ]
  }
];

const words = ["sitios simples", "experiencias claras", "productos útiles"];

function BrandIcon({ icon }) {
  const [width, height, , , path] = icon.icon;

  return (
    <svg className="brand-icon" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path fill="currentColor" d={path} />
    </svg>
  );
}

function App() {
  const [activeKind, setActiveKind] = useState("Todos");
  const [activeTerminal, setActiveTerminal] = useState("about");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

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
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeKind === "Todos") {
      return projects;
    }
    return projects.filter((project) => project.kind === activeKind);
  }, [activeKind]);

  const terminalContent = terminalViews.find((item) => item.label === activeTerminal) ?? terminalViews[0];

  return (
    <>
      <div className="mesh mesh-a" aria-hidden="true" />
      <div className="mesh mesh-b" aria-hidden="true" />

      <header className="site-header">
        <a href="#inicio" className="brand">
          VA
        </a>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#proyectos">Portfolio</a>
          <a href="https://github.com/wilson82490" target="_blank" rel="noreferrer">
            <BrandIcon icon={faGithub} />
            GitHub
          </a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero section reveal">
          <div className="hero-copy">
            <p className="kicker">Full-Stack Developer</p>
            <h1>
              Creo <span>{typed}</span>
              <span className="caret" aria-hidden="true">
                |
              </span>
            </h1>
            <p className="lead">
              Soy Vincenzo, desarrollador web enfocado en construir experiencias digitales limpias,
              funcionales y con una fuerte intención de negocio. Trabajo con interfaz, producto y
              arquitectura para que cada proyecto se vea profesional desde el primer clic.
            </p>
            <div className="hero-cta">
              <a href="#proyectos" className="btn btn-primary">
                Ver portfolio
              </a>
              <a
                href="https://github.com/wilson82490?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <BrandIcon icon={faGithub} />
                Repositorios
              </a>
            </div>
            <ul className="skills" aria-label="Habilidades principales">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <aside className="terminal-card" aria-label="Terminal interactiva de perfil">
            <div className="terminal-top">
              <span />
              <span />
              <span />
              <p>profile</p>
            </div>
            <div className="terminal-tabs">
              {terminalViews.map((tab) => (
                <button
                  key={tab.label}
                  className={tab.label === activeTerminal ? "is-active" : ""}
                  onClick={() => setActiveTerminal(tab.label)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="terminal-body">
              <p>
                <span className="prompt">$</span> profile --{terminalContent.label}
              </p>
              {terminalContent.lines.map((line) =>
                typeof line === "string" ? (
                  <p key={line}>{line}</p>
                ) : (
                  <p key={line.label}>
                    {line.label}:{" "}
                    <a href={line.url} target="_blank" rel="noreferrer">
                      <BrandIcon icon={line.icon} />
                      {line.url.replace("https://", "")}
                    </a>
                  </p>
                )
              )}
            </div>
          </aside>
        </section>

        <section id="proyectos" className="section reveal">
          <div className="section-head">
            <p className="kicker">Portfolio</p>
            <h2>Proyectos seleccionados</h2>
          </div>

          <div className="filters" role="tablist" aria-label="Filtro de proyectos">
            {["Todos", "Frontend", "Fullstack", "Web"].map((kind) => (
              <button
                key={kind}
                className={kind === activeKind ? "chip active" : "chip"}
                onClick={() => setActiveKind(kind)}
              >
                {kind}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article className="card" key={project.title}>
                <div className="card-head">
                  <p>{project.kind}</p>
                  {project.year && <span>{project.year}</span>}
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                {project.stack && (
                  <ul className="stack-list" aria-label={`Stack de ${project.title}`}>
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <div className="meta">
                  <strong>{project.impact}</strong>
                </div>
                {project.link ? (
                  <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                    Ver proyecto
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="servicios" className="section services-wrap reveal">
          <div className="section-head">
            <p className="kicker">Servicios</p>
            <h2>Enfoque práctico</h2>
          </div>
          <div className="services-panel">
            {services.map((service) => (
              <p key={service}>{service}</p>
            ))}
          </div>
        </section>

        <section id="github" className="section github reveal">
          <div className="section-head">
            <p className="kicker">GitHub</p>
            <h2>Repositorios</h2>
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
          <p className="kicker">Contacto</p>
          <h2>Hablemos de tu próximo proyecto</h2>
          <p>
            Estoy disponible para colaborar en productos digitales que necesiten mejor experiencia,
            mayor claridad y una ejecución sólida desde el frontend hasta la lógica de negocio.
          </p>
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

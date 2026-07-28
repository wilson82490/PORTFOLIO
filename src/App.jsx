import { useEffect, useMemo, useState } from "react";

const skills = ["React", "TypeScript", "Node.js", "Design Systems", "Web Performance", "SEO"];

const projects = [
  {
    title: "Checkout Atlas",
    year: "2026",
    kind: "Fullstack",
    summary:
      "Arquitectura de checkout modular para ecommerce con pagos en un paso, fallback offline y analitica por evento.",
    stack: ["React", "Node", "PostgreSQL"],
    impact: "+37% conversion mobile"
  },
  {
    title: "Signal Ops Dashboard",
    year: "2026",
    kind: "Frontend",
    summary:
      "Panel operacional con datos streaming, alertas de latencia y visualizaciones para equipos de soporte 24/7.",
    stack: ["React", "TypeScript", "WebSocket"],
    impact: "-43% tiempo de diagnostico"
  },
  {
    title: "Luma Booking Engine",
    year: "2025",
    kind: "Fullstack",
    summary:
      "Motor de reservas con calendario inteligente, validaciones de negocio y embudo de pago optimizado para mobile.",
    stack: ["React", "Express", "Stripe"],
    impact: "+61% reservas finalizadas"
  },
  {
    title: "Core Vitals Sprint",
    year: "2025",
    kind: "Performance",
    summary:
      "Refactor frontend para reducir bloqueos de render, eliminar JS no critico y subir Lighthouse en pages clave.",
    stack: ["Vite", "Code Splitting", "Caching"],
    impact: "100/100 performance"
  }
];

const services = [
  "Frontend a medida para SaaS y productos digitales",
  "Auditoria y mejora de performance (Core Web Vitals)",
  "Integracion API y arquitectura escalable de componentes",
  "Diseño y construccion de design systems"
];

const terminalViews = [
  {
    label: "about",
    lines: [
      "nombre: vincenzo",
      "rol: web developer",
      "base: remote / eu",
      "foco: producto, rendimiento y DX"
    ]
  },
  {
    label: "stack",
    lines: [
      "frontend: react, typescript, css architecture",
      "backend: node, express, sql",
      "tooling: vite, git, ci/cd",
      "testing: vitest, playwright"
    ]
  },
  {
    label: "contact",
    lines: [
      "email: tuemail@correo.com",
      "github: github.com/tuusuario",
      "linkedin: linkedin.com/in/tuusuario",
      "status: available for new projects"
    ]
  }
];

const words = ["interfaces premium", "productos rapidos", "experiencias robustas"];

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

    const intervalId = setInterval(tick, 95);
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
          VC.dev
        </a>
        <nav>
          <a href="#proyectos">Work</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero section reveal">
          <div className="hero-copy">
            <p className="kicker">Senior Web Developer</p>
            <h1>
              Construyo <span>{typed}</span>
              <span className="caret" aria-hidden="true">
                |
              </span>
            </h1>
            <p className="lead">
              Desarrollo experiencias web con enfoque de producto: arquitectura limpia, rendimiento
              real y una interfaz que proyecta valor desde la primera pantalla.
            </p>
            <div className="hero-cta">
              <a href="#proyectos" className="btn btn-primary">
                Ver case studies
              </a>
              <a href="#contacto" className="btn btn-secondary">
                Solicitar propuesta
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
              <p>dev-terminal</p>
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
              {terminalContent.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </aside>
        </section>

        <section id="proyectos" className="section reveal">
          <div className="section-head">
            <p className="kicker">Selected Work</p>
            <h2>Proyectos con impacto de negocio</h2>
          </div>

          <div className="filters" role="tablist" aria-label="Filtro de proyectos">
            {["Todos", "Frontend", "Fullstack", "Performance"].map((kind) => (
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
                  <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul className="stack-list" aria-label={`Stack de ${project.title}`}>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="meta">
                  <strong>{project.impact}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="servicios" className="section services-wrap reveal">
          <div className="section-head">
            <p className="kicker">Servicios</p>
            <h2>Construido para escalar</h2>
          </div>
          <div className="services-panel">
            {services.map((service) => (
              <p key={service}>{service}</p>
            ))}
          </div>
        </section>

        <section id="contacto" className="section contact reveal">
          <p className="kicker">Contacto</p>
          <h2>Hablemos de tu proximo lanzamiento</h2>
          <p>
            Si tienes un producto que necesita mejor UX, mejor performance o una base frontend mas
            robusta, puedo ayudarte a diseñar y construirlo.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href="mailto:tuemail@correo.com">
              Enviar email
            </a>
            <a className="btn btn-secondary" href="https://github.com" target="_blank" rel="noreferrer">
              Ver GitHub
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;

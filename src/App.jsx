function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav>
        <div className="container">
          <a href="#hero" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>
            Fernando<span>.</span>
          </a>
          <ul className="nav-links">
            <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>Sobre mí</a></li>
            <li><a href="#experience" onClick={(e) => { e.preventDefault(); scrollTo('experience') }}>Experiencia</a></li>
            <li><a href="#courses" onClick={(e) => { e.preventDefault(); scrollTo('courses') }}>Cursos</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Contacto</a></li>
          </ul>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero">
        <div className="container">
          <div className="hero-layout">
            <div className="hero-content">
              <p className="hero-greeting">👋 Hola, soy</p>
              <h1 className="hero-name">Fernando<br /><span>Romero</span></h1>
              <p className="hero-title">Desarrollador LookerML &amp; Data Analyst</p>
              <p className="hero-desc">
                Especialista en análisis de datos, modelos LookerML y visualización
                con Tableau y BigQuery. Transformo datos en insights accionables para
                la toma de decisiones estratégicas.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
                  <MailIcon /> Contactarme
                </button>
                <button className="btn btn-outline" onClick={() => scrollTo('experience')}>
                  <BriefcaseIcon /> Mi experiencia
                </button>
              </div>
            </div>
            <div className="hero-card">
              <div className="profile-card">
                <div className="profile-img-wrapper">
                  <img src="/img/profile.jpg" alt="Fernando Romero" className="profile-img" />
                  <div className="profile-glow" />
                </div>
                <h3 className="profile-name">Fernando Romero</h3>
                <p className="profile-role">Develop LookerML</p>
                <div className="profile-location">
                  <MapPinIcon /> Argentina
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about">
        <div className="container">
          <p className="section-label">Sobre mí</p>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Soy Desarrollador LookerML en <strong>NowVertical ES (formerly CoreBI)</strong>,
                especializado en análisis de datos, automatización de procesos y
                visualización estratégica. Con más de 5 años de experiencia en el
                área de datos, he colaborado en proyectos que abarcan desde la
                automatización de reportes hasta el seguimiento de operaciones críticas.
              </p>
              <p>
                Mi enfoque está en la creación de modelos LookerML y tableros
                interactivos para optimizar la toma de decisiones. Trabajo con
                herramientas como Tableau, BigQuery y Power BI, facilitando
                análisis avanzados y visualizaciones impactantes.
              </p>
              <p>
                Realizo reportes diarios automatizados publicados en Tableau Server,
                seguimiento de operaciones de campo, análisis de desvíos y búsqueda
                de causa raíz para comprender la inteligencia del negocio y asistir
                a la toma de decisiones de las distintas direcciones de la empresa.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">5+</div>
                <div className="stat-label">Años en datos</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">LookerML</div>
                <div className="stat-label">Especialidad</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">Tableau</div>
                <div className="stat-label">Visualización</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">BigQuery</div>
                <div className="stat-label">Databases</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience">
        <div className="container">
          <p className="section-label">Trayectoria</p>
          <h2 className="section-title">Experiencia Profesional</h2>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">Actual</div>
              <div className="timeline-role">Develop LookerML</div>
              <div className="timeline-company">NowVertical ES (formerly CoreBI)</div>
              <div className="timeline-desc">
                Desarrollo de soluciones de análisis de datos y automatización de procesos.
                Creación de modelos LookerML y tableros interactivos para optimizar la
                toma de decisiones estratégicas. Reportes diarios automatizados en Tableau
                Server, seguimiento de operaciones de campo (mantenimiento de red,
                infraestructura, energía) y análisis de desvíos con búsqueda de causa raíz.
              </div>
              <div className="tech-tags">
                <span className="tech-tag">LookerML</span>
                <span className="tech-tag">Tableau</span>
                <span className="tech-tag">BigQuery</span>
                <span className="tech-tag">SQL</span>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">2020 — Actual</div>
              <div className="timeline-role">Analista de Datos</div>
              <div className="timeline-company">Experiencia previa</div>
              <div className="timeline-desc">
                Más de 5 años de experiencia en análisis de datos, automatización de
                reportes y visualización. Colaboración en proyectos multi-industria
                abarcando desde la automatización de reportes hasta el seguimiento
                de operaciones críticas, aplicando herramientas de BI y análisis
                avanzado para empoderar a las organizaciones con insights accionables.
              </div>
              <div className="tech-tags">
                <span className="tech-tag">Power BI</span>
                <span className="tech-tag">Python</span>
                <span className="tech-tag">R</span>
                <span className="tech-tag">SQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <section id="courses">
        <div className="container">
          <p className="section-label">Formación</p>
          <h2 className="section-title">Cursos &amp; Certificaciones</h2>

          <div className="courses-grid">
            <div className="course-card">
              <div className="course-icon"><CertIcon /></div>
              <h3>Looker — Projeto LookML e Camada Semântica</h3>
              <p className="course-institution">Google / Looker</p>
            </div>
            <div className="course-card">
              <div className="course-icon"><CertIcon /></div>
              <h3>Data Analytics</h3>
              <p className="course-institution">EducacionIT</p>
            </div>
            <div className="course-card">
              <div className="course-icon"><CertIcon /></div>
              <h3>Python para Análisis de Datos</h3>
              <p className="course-institution">EducacionIT</p>
            </div>
            <div className="course-card">
              <div className="course-icon"><CertIcon /></div>
              <h3>Análisis de Datos con Lenguaje R</h3>
              <p className="course-institution">EducacionIT</p>
            </div>
            <div className="course-card">
              <div className="course-icon"><CertIcon /></div>
              <h3>Power BI</h3>
              <p className="course-institution">EducacionIT</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact">
        <div className="container">
          <div className="contact-card">
            <p className="section-label">Contacto</p>
            <h2 className="section-title">Trabajemos juntos</h2>
            <p>
              Si tenés un proyecto de datos en mente o querés discutir una idea,
              no dudes en escribirme. Estoy abierto a nuevas oportunidades
              y colaboraciones.
            </p>
            <div className="contact-links">
              <a href="mailto:ferchu.fr@gmail.com" className="contact-link">
                <MailIcon /> ferchu.fr@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/fernando-romero-33b40626/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <LinkedinIcon /> LinkedIn
              </a>
              <a href="https://github.com/FerchuFr" target="_blank" rel="noopener noreferrer" className="contact-link">
                <GitHubIcon /> GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Fernando Romero. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  )
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 4L12 13 2 4" />
    </svg>
  )
}

function BriefcaseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function CertIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export default App

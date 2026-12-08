import React, { useState } from 'react';
import {
  profileData,
  aboutParagraphs,
  projectsData,
  skillsData,
  educationData,
} from './data/portfolioData';

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="app">
      {/* Navegación superior */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#inicio" className="brand">
            <span className="brand-dot" />
            <span>JRQuinto</span>
          </a>
          <nav className="nav-links">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#stack">Stack</a>
            <a href="#formacion">Formación</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className="hero">
          <div className="container">
            <div className="badge">Disponible para incorporación · Full Stack / BBDD / Web</div>
            <h1>{profileData.name}</h1>
            <p className="hero-role">{profileData.role}</p>
            <p className="hero-tagline">{profileData.tagline}</p>
            <p className="hero-summary">{profileData.summary}</p>

            <div className="hero-actions">
              <a href="#proyectos" className="btn btn-primary">
                Ver proyectos
              </a>
              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                GitHub
              </a>
              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn
              </a>
              <a href={`mailto:${profileData.contact.email}`} className="btn btn-ghost">
                {profileData.contact.email}
              </a>
            </div>
          </div>
        </section>

        {/* Sobre mí */}
        <section id="sobre-mi" className="section">
          <div className="container">
            <h2 className="section-title">Sobre mí</h2>
            <div className="card about-card">
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Proyectos destacados</h2>
              <p className="section-subtitle">
                Aplicaciones full-stack desarrolladas de extremo a extremo con arquitectura limpia y control de versiones.
              </p>
            </div>

            <div className="projects-grid">
              {projectsData.map((project) => (
                <article key={project.id} className="card project-card">
                  <div className="project-top">
                    <div>
                      <span className="status-pill">{project.status}</span>
                      <h3>{project.title}</h3>
                      <p className="project-subtitle">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="project-description">{project.description}</p>

                  {/* Zona de capturas */}
                  <div className="screenshots-box">
                    {project.screenshots && project.screenshots.length > 0 ? (
                      <div className="screenshots-grid">
                        {project.screenshots.map((src, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="screenshot-thumb"
                            onClick={() => setSelectedImage(src)}
                            title="Ampliar captura"
                          >
                            <img
                              src={src}
                              alt={`Captura ${idx + 1} de ${project.title}`}
                              loading="lazy"
                            />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="screenshot-placeholder">
                        <span className="placeholder-icon">[ IMG ]</span>
                        <p>{project.screenshotHint}</p>
                      </div>
                    )}
                  </div>

                  {/* Puntos clave */}
                  <ul className="highlights-list">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="tags-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Nota de código privado */}
                  <div className="project-footer">
                    <p className="availability-note">{project.availabilityNote}</p>
                    <a
                      href={`mailto:${profileData.contact.email}?subject=Consulta%20sobre%20${encodeURIComponent(
                        project.title
                      )}`}
                      className="inline-link"
                    >
                      Solicitar demo →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stack técnico */}
        <section id="stack" className="section">
          <div className="container">
            <h2 className="section-title">Stack y competencias técnicas</h2>
            <div className="skills-grid">
              {skillsData.map((group) => (
                <div key={group.category} className="card skill-card">
                  <h3>{group.category}</h3>
                  <div className="tags-row">
                    {group.items.map((item) => (
                      <span key={item} className="tech-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formación */}
        <section id="formacion" className="section">
          <div className="container">
            <h2 className="section-title">Formación y acreditaciones</h2>
            <div className="education-list">
              {educationData.map((edu, index) => (
                <div key={index} className="card edu-card">
                  <h3>{edu.title}</h3>
                  <p>{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="section">
          <div className="container">
            <div className="card contact-card">
              <h2>Contacto</h2>
              <p>
                ¿Buscas un perfil junior con base sólida en Java, React, MySQL y entornos Linux? Puedes escribirme directamente o revisar mi actividad profesional.
              </p>
              <div className="contact-actions">
                <a href={`mailto:${profileData.contact.email}`} className="btn btn-primary">
                  Enviar correo
                </a>
                <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
                  {copiedEmail ? 'Correo copiado ✓' : profileData.contact.email}
                </button>
                <a
                  href={profileData.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub
                </a>
                <a
                  href={profileData.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {profileData.name}</p>
          <p className="footer-sub">Desarrollado con React + Vite</p>
        </div>
      </footer>

      {/* Modal para ampliar capturas */}
      {selectedImage && (
        <div className="modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedImage(null)}
            >
              Cerrar ✕
            </button>
            <img src={selectedImage} alt="Vista ampliada del proyecto" />
          </div>
        </div>
      )}
    </div>
  );
}
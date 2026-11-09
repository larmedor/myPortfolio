import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react'
import { experienceItems, educationItems } from './data/experience'
import { projects } from './data/projects'
import { skillGroups } from './data/skills'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('olugbasaahmed@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container nav-row">
          <a className="wordmark" href="#top" aria-label="Ahmed Olugbasa home">
            AHMED OLUGBASA
          </a>

          <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="nav-cta" href="#contact">
            Let's Talk
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="top">
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="eyebrow">Full-Stack Software Engineer • Lagos, Nigeria</p>
              <h1>I build software from the interface to the infrastructure.</h1>
              <p className="lede">
                I'm Ahmed Olugbasa, a full-stack software engineer building responsive digital
                experiences, reliable backend systems, and practical technology solutions.
              </p>

              <div className="descriptor-row" aria-label="Professional specialties">
                <span>Frontend Engineering</span>
                <span>Backend Engineering</span>
                <span>AI-Powered Applications</span>
              </div>

              <div className="cta-row">
                <a className="primary-btn" href="#projects">
                  Explore My Work
                  <ArrowRight size={18} />
                </a>
                <a className="secondary-btn" href="#contact">
                  Let's Connect
                </a>
              </div>

              <div className="social-row" aria-label="Social links">
                <a href="https://github.com/Ahmedscreativeverse" target="_blank" rel="noreferrer">
                  <ArrowUpRight size={16} />
                  GitHub
                </a>
                <a href="https://linkedin.com/in/olugbasa-ahmed" target="_blank" rel="noreferrer">
                  <ArrowUpRight size={16} />
                  LinkedIn
                </a>
              </div>

              <div className="availability" aria-label="Current availability status">
                <span className="availability-dot" />
                Open to opportunities
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              aria-hidden="true"
            >
              <div className="visual-frame">
                <div className="frame-top">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="visual-stack">
                  <div className="panel panel-large">
                    <p>product design</p>
                    <strong>Interface</strong>
                    <div className="bars">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>

                  <div className="panel panel-inline">
                    <p>backend</p>
                    <strong>API</strong>
                  </div>

                  <div className="panel panel-inline muted">
                    <p>systems</p>
                    <strong>AI + Data</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container narrow-block">
            <div className="section-heading">
              <p className="kicker">About</p>
              <h2>Building software that works in the real world.</h2>
            </div>

            <div className="about-copy">
              <p>
                I'm interested in how ideas become functional software products. My work spans
                frontend and backend development, from creating intuitive interfaces and responsive
                experiences to building APIs, application logic, and database-driven systems.
              </p>
              <p>
                Through structured engineering training, collaborative projects, and practical
                development experience, I've developed an approach centred on understanding problems,
                writing maintainable code, and delivering solutions that work.
              </p>
              <p>
                I enjoy learning, experimenting with emerging technologies, and collaborating with
                people who are passionate about building meaningful products.
              </p>
            </div>

            <div className="about-meta">
              <div>
                <Code2 size={18} />
                <span>Semicolon Africa training</span>
              </div>
              <div>
                <Database size={18} />
                <span>Frontend & backend experience</span>
              </div>
              <div>
                <BrainCircuit size={18} />
                <span>AI-powered product thinking</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="expertise">
          <div className="container">
            <div className="section-heading">
              <p className="kicker">Expertise</p>
              <h2>Engineering capabilities across the stack.</h2>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="section-heading">
              <p className="kicker">Selected projects</p>
              <h2>Focused product work with technical depth.</h2>
            </div>

            <div className="projects-list">
              {projects.map((project, index) => (
                <article className="project-item" key={project.name}>
                  <div className="project-index">0{index + 1}</div>

                  <div className={`project-visual ${project.visualClass}`} aria-hidden="true">
                    <div className="device-shell">
                      <div className="device-header">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      <div className="mockup-content">
                        <div className="mockup-sidebar"></div>
                        <div className="mockup-body">
                          <div className="mockup-line long"></div>
                          <div className="mockup-line"></div>
                          <div className="mockup-cards">
                            <div></div>
                            <div></div>
                            <div></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="project-copy">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-detail-block">
                      <h4>Problem</h4>
                      <p>{project.problem}</p>
                    </div>
                    <div className="project-detail-block">
                      <h4>My contribution</h4>
                      <p>{project.contribution}</p>
                    </div>

                    <div className="stack-row">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.live ? (
                        <a href={project.live} target="_blank" rel="noreferrer">
                          Live website
                          <ExternalLink size={15} />
                        </a>
                      ) : null}
                      {project.repo ? (
                        <a href={project.repo} target="_blank" rel="noreferrer">
                          GitHub
                          <ArrowUpRight size={15} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container narrow-block">
            <div className="section-heading">
              <p className="kicker">Experience</p>
              <h2>Hands-on product engineering and collaborative delivery.</h2>
            </div>

            <div className="timeline">
              {experienceItems.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.company}`}>
                  <div className="timeline-dot" aria-hidden="true"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h3>{item.role}</h3>
                      <span>{item.company}</span>
                    </div>
                    <p className="timeline-meta">
                      {item.location}
                      {item.period ? ` • ${item.period}` : ''}
                    </p>
                    <ul>
                      {item.description.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section certifications" aria-labelledby="certifications-heading">
          <div className="container narrow-block">
            <div className="section-heading">
              <p className="kicker">Education & learning</p>
              <h2 id="certifications-heading">A foundation in engineering and emerging AI.</h2>
            </div>

            <ul className="cert-list">
              {educationItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="contact-wrap">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="kicker light">Contact</p>
              <h2>Let's build something meaningful.</h2>
              <p>
                Have an interesting problem to solve, a product worth building, or an opportunity to
                collaborate? I'd love to hear about it.
              </p>
            </div>

            <div className="contact-links">
              <a href="mailto:olugbasaahmed@gmail.com">
                <Mail size={16} />
                olugbasaahmed@gmail.com
              </a>
              <a href="https://linkedin.com/in/olugbasa-ahmed" target="_blank" rel="noreferrer">
                <ArrowUpRight size={16} />
                LinkedIn
              </a>
              <a href="https://github.com/Ahmedscreativeverse" target="_blank" rel="noreferrer">
                <ArrowUpRight size={16} />
                GitHub
              </a>
              <div className="location-line">
                <MapPin size={16} />
                Lagos, Nigeria.
              </div>
            </div>

            <div className="contact-actions">
              <button type="button" onClick={handleCopyEmail}>
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <a href="mailto:olugbasaahmed@gmail.com">Start a conversation</a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <div>
            <div className="footer-wordmark">AHMED OLUGBASA</div>
            <p>Full-Stack Software Engineer.</p>
          </div>
          <p>© {new Date().getFullYear()}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

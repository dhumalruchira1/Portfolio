import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolio'
import '../styles/projects.css'

export default function Projects() {
  const [notice, setNotice] = useState('')
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const showNotice = (label) => {
    setNotice(
      `The ${label} link for this project is a placeholder — add it in src/data/portfolio.js.`,
    )
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setNotice(''), 6000)
  }

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          eyebrow="My projects"
          title="Selected work."
          description="Three projects where I explored connected devices, wellness tracking and applied machine learning — each one built end-to-end."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.06}
              className={`project-card glass ${index === 0 ? 'project-card--featured' : ''}`}
            >
              <div className="project-media">
                <img src={project.image} alt={`${project.title} — project visual`} loading="lazy" />
                <span className={`project-glow project-glow--${project.accent}`} aria-hidden="true" />
                <span className="project-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>

              <div className="project-body">
                <p className="project-subtitle">{project.subtitle}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                {index === 0 && <p className="project-detail">{project.detail}</p>}

                <ul className="project-tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li className="tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  {project.liveUrl ? (
                    <a
                      className="btn btn--sm btn--primary"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Live demo
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--sm btn--primary is-placeholder"
                      onClick={() => showNotice('Live demo')}
                      title="Add your live demo URL in src/data/portfolio.js"
                    >
                      Live demo
                      <ExternalLink size={14} />
                    </button>
                  )}

                  {project.githubUrl ? (
                    <a
                      className="btn btn--sm btn--ghost"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--sm btn--ghost is-placeholder"
                      onClick={() => showNotice('GitHub')}
                      title="Add your repository URL in src/data/portfolio.js"
                    >
                      <Github size={14} />
                      GitHub
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {notice && (
          <p className="projects-notice" role="status">
            {notice}
          </p>
        )}

        <p className="projects-foot">
          Project links are placeholders — add your real demo and repository URLs in{' '}
          <code>src/data/portfolio.js</code>.
        </p>
      </div>
    </section>
  )
}

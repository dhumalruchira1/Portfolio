import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { education } from '../data/portfolio'
import '../styles/education.css'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          title="My academic journey."
          description="A timeline of the degrees and milestones that shaped how I think about software — from fundamentals to postgraduate study."
        />

        <ol className="timeline">
          {education.map((item, index) => (
            <li className="timeline-item" key={`${item.degree}-${index}`}>
              <span className="timeline-node" aria-hidden="true">
                <GraduationCap size={16} />
              </span>

              <Reveal delay={index * 0.06}>
                <div className={`timeline-card glass ${item.placeholder ? 'is-placeholder' : ''}`}>
                  <div className="timeline-top">
                    <span className="timeline-period">{item.period}</span>
                    {item.status && <span className="tag tag--soft">{item.status}</span>}
                  </div>

                  <h3 className="timeline-degree">{item.degree}</h3>
                  <p className="timeline-field">{item.field}</p>
                  {item.institution ? (
                    <p className="timeline-inst">{item.institution}</p>
                  ) : (
                    <p className="placeholder-note">Institution details to be added</p>
                  )}

                  <p className="timeline-desc">{item.description}</p>

                  {item.highlights.length > 0 && (
                    <ul className="timeline-tags">
                      {item.highlights.map((highlight) => (
                        <li className="tag" key={highlight}>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

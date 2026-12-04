import { Award, BadgeCheck, Trophy } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { certifications } from '../data/portfolio'
import '../styles/certifications.css'

const ICONS = {
  Certification: BadgeCheck,
  Achievement: Trophy,
  Workshop: Award,
}

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <SectionHeading
          eyebrow="Certifications & achievements"
          title="Milestones worth framing."
          description="A space for the courses, certificates and achievements that mark the journey — ready for your credentials."
        />

        <div className="cert-grid">
          {certifications.map((item, index) => {
            const Icon = ICONS[item.kind] || BadgeCheck
            return (
              <Reveal key={`${item.kind}-${index}`} delay={index * 0.06}>
                <article className={`cert-card glass ${item.placeholder ? 'is-placeholder' : ''}`}>
                  <div className="cert-icon">
                    <Icon size={20} />
                  </div>
                  <span className="cert-kind">{item.kind}</span>
                  <h3 className="cert-title">{item.title}</h3>
                  <p className="cert-issuer">
                    {item.issuer || 'Issuing organisation to be added'}
                  </p>
                  <span className="cert-year">{item.year || '20XX'}</span>
                </article>
              </Reveal>
            )
          })}
        </div>

        <p className="cert-foot">
          These cards are placeholders — replace them with your certificates and
          achievements in <code>src/data/portfolio.js</code>.
        </p>
      </div>
    </section>
  )
}

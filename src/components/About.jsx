import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { interests, profile, stats } from '../data/portfolio'
import '../styles/about.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div className="about-main">
          <SectionHeading
            eyebrow="About me"
            title="Curious by default, building with intent."
          />

          <Reveal delay={0.05}>
            <p className="about-lead">
              I&apos;m Ruchira — an MCA student and aspiring full stack developer who
              enjoys the whole journey of a product: the idea, the interface and the code
              holding it together.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="about-body">
              My favourite part of building software is the moment a rough idea becomes
              something people can click, scroll and use. I care about clean, reusable
              code and interfaces that feel effortless — from responsive layouts on the
              front end to the APIs and data models behind them.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="about-body">
              Right now I&apos;m deepening my skills across the MERN stack while exploring
              how artificial intelligence and machine learning can make products more
              thoughtful. When I&apos;m not in class, I&apos;m usually experimenting with a
              new library, reading about cloud architecture, or shipping a side project to
              learn something a tutorial can&apos;t teach.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="about-interests">
              <span className="about-interests-label">Interests</span>
              <div className="about-chips">
                {interests.map((interest) => (
                  <span className="tag" key={interest}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="about-stats">
              {stats.map((stat) => (
                <div className="about-stat" key={stat.label}>
                  <span className="about-stat-value">{stat.value}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="about-side">
          <Reveal delay={0.12} y={34}>
            <div className="about-card glass">
              <div className="about-card-icon">
                <GraduationCap size={20} />
              </div>
              <p className="about-card-eyebrow">Education</p>
              <h3 className="about-card-title">Master of Computer Applications</h3>
              <p className="about-card-meta">MCA · Ongoing</p>
              <p className="about-card-text">
                Postgraduate study in computer applications with a focus on modern
                application development, databases, AI and cloud computing.
              </p>
              <p className="placeholder-note">Institution &amp; years to be added</p>
            </div>
          </Reveal>

          <Reveal delay={0.2} y={34}>
            <div className="about-card about-card--accent glass">
              <div className="about-card-icon">
                <Sparkles size={20} />
              </div>
              <p className="about-card-eyebrow">Currently exploring</p>
              <ul className="about-explore">
                <li>Advanced React patterns</li>
                <li>Applied machine learning</li>
                <li>Cloud fundamentals on AWS</li>
                <li>Clean backend architecture</li>
              </ul>
              <a className="about-card-link" href="#projects">
                See what I&apos;ve built
                <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.28} y={34}>
            <div className="about-signature glass">
              <p>{profile.subtitle}</p>
              <span>— {profile.name}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

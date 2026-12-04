import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Atom,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Database,
  GitBranch,
  Globe,
  Network,
  Palette,
  Server,
  Table2,
  Terminal,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups, skills } from '../data/portfolio'
import '../styles/skills.css'

const ICONS = {
  html: Code2,
  css: Palette,
  js: Braces,
  react: Atom,
  node: Server,
  express: Network,
  mongo: Database,
  python: Terminal,
  java: Coffee,
  php: Globe,
  mysql: Table2,
  git: GitBranch,
  cloud: Cloud,
}

export default function Skills() {
  const [group, setGroup] = useState('All')
  const visible = group === 'All' ? skills : skills.filter((skill) => skill.group === group)

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          eyebrow="Technical skills"
          title="The tools I build with."
          description="A growing toolkit across the front end, back end, data and cloud — picked up through coursework, projects and a lot of late-night debugging."
        />

        <Reveal delay={0.05}>
          <div className="skills-toolbar" role="tablist" aria-label="Filter skills by category">
            {skillGroups.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={group === item}
                className={`skills-filter ${group === item ? 'is-active' : ''}`}
                onClick={() => setGroup(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div className="skill-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((skill, index) => {
              const Icon = ICONS[skill.icon] || Code2
              return (
                <motion.article
                  layout
                  key={skill.name}
                  className="skill-card"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.035, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-note">{skill.note}</p>
                  <span className="skill-group">{skill.group}</span>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="skills-foot">
            Always learning — currently adding more depth to cloud, testing and applied AI.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

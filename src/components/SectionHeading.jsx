import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <Reveal className={`section-head ${align === 'center' ? 'section-head--center' : ''}`}>
      <span className="eyebrow">
        <span className="eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-sub">{description}</p>}
    </Reveal>
  )
}

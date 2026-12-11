import { ArrowUpRight, GraduationCap } from 'lucide-react'

type EducationProps = {
  education: { school: string; degree: string }[]
  certifications: { title: string; issuer: string; url: string }[]
  linkedin?: string
}

export function Education({ education, certifications, linkedin }: EducationProps) {
  if (!education.length && !certifications.length) return null

  return (
    <section className="section education-section" id="education">
      <div className="education-intro">
        <p className="eyebrow"><span>+</span> ALWAYS LEARNING</p>
        <h2>Learning with <span>purpose.</span></h2>
        {linkedin && <a className="education-link" href={linkedin} target="_blank" rel="noreferrer">VIEW LINKEDIN <ArrowUpRight size={15} /></a>}
      </div>
      <div className="education-list">
        <div className="education-group">
          <p className="education-heading"><GraduationCap size={18} /> EDUCATION</p>
          {education.map(item => <div className="education-entry" key={`${item.school}-${item.degree}`}><h3>{item.school}</h3><p>{item.degree}</p></div>)}
        </div>
        <div className="education-group">
          <p className="education-heading">CERTIFICATIONS</p>
          {certifications.map(item => <a className="certification-entry" key={item.title} href={item.url} target="_blank" rel="noreferrer"><span><strong>{item.title}</strong><small>{item.issuer}</small></span><ArrowUpRight size={18} /></a>)}
        </div>
      </div>
    </section>
  )
}

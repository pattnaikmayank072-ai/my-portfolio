import { ArrowUpRight, Activity, Bot, ChartNoAxesCombined } from 'lucide-react'

type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  github: string
  demo?: string
  visual: 'healthcare' | 'churn' | 'chat'
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'healthcare') {
    return <div className="project-visual visual-health" aria-hidden="true"><div className="visual-window"><div className="window-top"><span className="window-icon"><Activity size={16} /></span><span>TRIAGE WORKSPACE</span><span className="window-dots">•••</span></div><div className="health-content"><div className="health-title">Patient overview <span>Today</span></div><div className="health-row"><i /><span><b>Patient intake</b><small>Review in progress</small></span><em>IN REVIEW</em></div><div className="health-row"><i /><span><b>Clinical review</b><small>Care team workflow</small></span><em>ACTIVE</em></div><div className="health-lines"><span /><span /><span /></div></div></div><span className="visual-caption">A LITTLE MORE HUMAN, BY DESIGN.</span></div>
  }
  if (type === 'churn') {
    return <div className="project-visual visual-churn" aria-hidden="true"><div className="chart-card"><div className="chart-card-top"><span><ChartNoAxesCombined size={17} /> PREDICTION MODEL</span><span>↗</span></div><div className="chart-label">Making sense<br />of the signals.</div><div className="bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="chart-bottom"><span>DATA IN</span><span>INSIGHT OUT</span></div></div></div>
  }
  return <div className="project-visual visual-chat" aria-hidden="true"><div className="chat-card"><div className="chat-head"><span><Bot size={17} /> AI ASSISTANT</span><span>● ONLINE</span></div><div className="chat-bubble user-bubble">Can we make this simpler?</div><div className="chat-bubble ai-bubble">Absolutely. Let&apos;s figure it out together.<span>+</span></div><div className="chat-input">Ask anything <span>↗</span></div></div></div>
}

export function Projects({ projects }: { projects: Project[] }) {
  return <section id="work" className="section work-section"><div className="section-heading"><div><p className="eyebrow"><span>+</span> SELECTED WORK</p><h2>Ideas, made <span>real.</span></h2></div><p>A selection of projects exploring AI, data, and building for people.</p></div><div className="projects-grid">{projects.map((project, index) => <article className="project" key={project.title}><ProjectVisual type={project.visual} /><div className="project-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></div><div className="project-title-row"><h3>{project.title}</h3><a className="project-arrow" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={21} /></a></div><p className="project-description">{project.description}</p><div className="project-bottom"><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="demo-link">Live demo <ArrowUpRight size={14} /></a>}</div></article>)}</div><div className="work-footer"><span>There&apos;s more where that came from.</span><a href="https://github.com/pattnaikmayank072-ai?tab=repositories" target="_blank" rel="noreferrer">EXPLORE ALL PROJECTS <ArrowUpRight size={16} /></a></div></section>
}

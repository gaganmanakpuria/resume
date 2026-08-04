import { getTheme } from '../data/themeRegistry';
export default function ResumePreview({ resume, compact=false }) {
  const p=resume.personal; const theme=getTheme(resume.template,resume.themeVersion);
  const style={'--accent':theme.colors.accent,'--paper-font':theme.fonts.body,'--heading-font':theme.fonts.heading,'--paper-margin':theme.margins,'--section-gap':theme.spacing.section};
  return <div className={`resume-paper theme-${theme.id} ${compact?'compact':''}`} data-theme-version={theme.version} data-paper={resume.design.paper} style={style} aria-label="Live resume preview">
    <div className="paper-head"><div><h1>{p.firstName} {p.lastName}</h1><h2>{p.title}</h2></div><div className="contact"><span>{p.email}</span><span>{p.phone}</span><span>{p.location}</span></div></div>
    <section><h3>PROFILE</h3><p>{resume.summary}</p></section>
    <section><h3>EXPERIENCE</h3>{resume.experience.map(x=><article key={x.id}><div className="job-head"><strong>{x.role}</strong><span>{x.start} — {x.end}</span></div><div className="company">{x.company} · {x.location}</div><ul>{x.bullets.split('\n').map((b,i)=><li key={i}>{b}</li>)}</ul></article>)}</section>
    <div className="paper-cols"><section><h3>EDUCATION</h3>{resume.education.map(x=><article key={x.id}><strong>{x.degree}</strong><div>{x.school}</div><small>{x.start} — {x.end}</small></article>)}</section><section><h3>EXPERTISE</h3><div className="skill-list">{resume.skills.map(s=><span key={s}>{s}</span>)}</div></section></div>
    <footer>1</footer>
  </div>;
}

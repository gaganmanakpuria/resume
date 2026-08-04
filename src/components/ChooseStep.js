import { useState } from 'react';
import { Icon } from './Icons';

const templates=[
  {name:'Editorial',type:'Professional',premium:false,look:'editorial'}, {name:'Cobalt',type:'Modern',premium:false,look:'cobalt'},
  {name:'Linear',type:'ATS-friendly',premium:false,look:'linear'}, {name:'Executive',type:'Executive',premium:true,look:'executive'},
  {name:'Contour',type:'Technical',premium:true,look:'contour'}, {name:'Graduate',type:'Fresher',premium:false,look:'graduate'},
];
const filters=['All templates','ATS-friendly','Modern','Technical','Fresher','Professional','Executive'];
export default function ChooseStep({resume,setResume,onContinue}){
 const [filter,setFilter]=useState('All templates'); const [preview,setPreview]=useState(null); const [method,setMethod]=useState('template');
 const visible=templates.filter(t=>filter==='All templates'||t.type===filter);
 return <main className="choose-page"><div className="eyebrow">STEP 1 OF 3</div><h1>How would you like to begin?</h1><p className="lead">Choose a polished template or bring your current resume. You can change the design anytime.</p>
 <div className="method-grid"><button className={`method ${method==='scratch'?'selected':''}`} onClick={()=>setMethod('scratch')}><span className="method-icon"><Icon name="plus"/></span><span><strong>Start from scratch</strong><small>Use our guided editor with helpful examples</small></span><i/></button><label className={`method ${method==='upload'?'selected':''}`}><input type="file" accept=".pdf,.docx" onChange={()=>setMethod('upload')}/><span className="method-icon"><Icon name="upload"/></span><span><strong>Upload your resume</strong><small>PDF or DOCX · We'll organize the content</small></span><i/></label></div>
 <div className="divider"><span>or choose a template</span></div>
 <div className="template-heading"><div><h2>Designed to make an impression</h2><p>Every template is recruiter-ready and fully customizable.</p></div><div className="legend"><span><i className="free-dot"/> Free</span><span><i className="premium-dot"/> Premium</span></div></div>
 <div className="filters" role="group" aria-label="Filter templates">{filters.map(f=><button className={filter===f?'active':''} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div>
 <div className="templates">{visible.map(t=><div className={`template-card ${resume.template===t.name&&method==='template'?'selected':''}`} key={t.name} onClick={()=>{setMethod('template');setResume(r=>({...r,template:t.name}))}}><div className={`template-sheet ${t.look}`}><div className="fake-name"/><div className="fake-role"/><div className="fake-grid"><div><i/><i/><i/><b/><i/><i/></div><div><b/><i/><i/><b/><i/><i/></div></div><button className="preview-button" onClick={e=>{e.stopPropagation();setPreview(t)}}><Icon name="eye"/> Preview</button>{t.premium&&<span className="premium-badge">✦ Premium</span>}</div><div className="template-label"><div><strong>{t.name}</strong><small>{t.type}</small></div><span className="radio">{resume.template===t.name&&method==='template'&&<i/>}</span></div></div>)}</div>
 <section className="role-card"><div><span className="briefcase">▣</span><div><h3>Tailor your starting point</h3><p>We'll personalize guidance and examples for your goals.</p></div></div><label>Target job title<input value={p(resume,'targetRole')} onChange={e=>setResume(r=>({...r,targetRole:e.target.value}))} placeholder="e.g. Senior Product Designer"/></label><label>Experience level<select value={resume.level||'Mid-level (3–7 years)'} onChange={e=>setResume(r=>({...r,level:e.target.value}))}><option>Entry-level (0–2 years)</option><option>Mid-level (3–7 years)</option><option>Senior (8+ years)</option></select></label></section>
 <div className="start-row"><div><span className="mini-check"><Icon name="check" size={13}/></span><p><strong>Your progress is saved automatically</strong><small>Come back anytime and pick up where you left off.</small></p></div><button className="primary large" onClick={onContinue}>Start Building <Icon name="arrow"/></button></div>
 {preview&&<div className="modal-backdrop" onClick={()=>setPreview(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setPreview(null)}>×</button><h2>{preview.name} template</h2><div className={`template-sheet modal-sheet ${preview.look}`}><div className="fake-name"/><div className="fake-role"/><div className="fake-grid"><div><i/><i/><i/><b/><i/><i/></div><div><b/><i/><i/><b/><i/><i/></div></div></div><button className="primary" onClick={()=>{setResume(r=>({...r,template:preview.name}));setMethod('template');setPreview(null)}}>Use this template</button></div></div>}
 </main>;
}
function p(obj,key){return obj[key]||''}

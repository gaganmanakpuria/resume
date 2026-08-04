import { Icon } from './Icons';
export default function ProgressHeader({ step, setStep }) {
  const labels = ['Choose', 'Build', 'Review & Export'];
  return <header className="progress-header">
    <button className="brand" onClick={() => setStep(1)} aria-label="Resume Studio home"><span><Icon name="logo" size={20}/></span> Resume Studio</button>
    <nav aria-label="Resume progress">{labels.map((label, index) => { const number=index+1; return <button key={label} className={`step ${step===number?'active':''} ${step>number?'done':''}`} onClick={() => number <= step && setStep(number)} disabled={number > step} aria-current={step===number?'step':undefined}><i>{step>number?<Icon name="check" size={14}/>:number}</i><b>{label}</b>{index<2&&<em/>}</button>; })}</nav>
    <div className="header-actions"><button className="help">Help center</button><span className="avatar">OB</span></div>
  </header>;
}

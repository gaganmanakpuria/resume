import { useEffect, useState } from 'react'; import './App.css';
import ProgressHeader from './components/ProgressHeader'; import ChooseStep from './components/ChooseStep'; import BuildStep from './components/BuildStep'; import ReviewStep from './components/ReviewStep'; import { seededResume } from './data/resumeSchema';
const STORAGE_KEY='resume-studio-draft-v1';
function App(){const [step,setStep]=useState(1); const [resume,setResume]=useState(()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||seededResume}catch{return seededResume}}); useEffect(()=>{localStorage.setItem(STORAGE_KEY,JSON.stringify(resume))},[resume]); const goFix=()=>setStep(2);
return <div className="app"><ProgressHeader step={step} setStep={setStep}/>{step===1&&<ChooseStep resume={resume} setResume={setResume} onContinue={()=>setStep(2)}/>} {step===2&&<BuildStep resume={resume} setResume={setResume} onNext={()=>setStep(3)}/>} {step===3&&<ReviewStep resume={resume} setResume={setResume} onFix={goFix}/>}</div>}
export default App;

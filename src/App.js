import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import ProgressHeader from './components/ProgressHeader';
import ChooseStep from './components/ChooseStep';
import BuildStep from './components/BuildStep';
import ReviewStep from './components/ReviewStep';
import { migrateResume, SCHEMA_VERSION, seededResume } from './data/resumeSchema';

export const STORAGE_KEY = 'resume-studio-draft-v2';
export const BACKUP_KEY = 'resume-studio-draft-backup';
export const PENDING_KEY = 'resume-studio-pending';
export const STEP_KEY = 'resume-studio-step';
const APPEARANCE_KEY = 'resume-studio-appearance';

function readDraft() {
  try {
    const raw = localStorage.getItem(PENDING_KEY) || localStorage.getItem(STORAGE_KEY);
    if (!raw) return migrateResume(seededResume);
    const parsed = JSON.parse(raw);
    if (parsed.schemaVersion !== SCHEMA_VERSION) localStorage.setItem(BACKUP_KEY, raw);
    return migrateResume(parsed);
  } catch {
    try { localStorage.setItem(BACKUP_KEY, localStorage.getItem(STORAGE_KEY) || ''); } catch {}
    return migrateResume(seededResume);
  }
}
function preference(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } }

export default function App() {
  const [step, setStep] = useState(() => { const saved = Number(preference(STEP_KEY, '1')); return [1, 2, 3].includes(saved) ? saved : 1; });
  const [resume, setResumeState] = useState(readDraft);
  const [saveState, setSaveState] = useState('idle');
  const [appearance, setAppearance] = useState(() => preference(APPEARANCE_KEY, 'system'));
  const [buildSection, setBuildSection] = useState('experience');
  const initialized = useRef(false);
  const timer = useRef();
  const revision = useRef(resume.revision || 1);

  const setResume = useCallback(update => setResumeState(current => {
    const next = typeof update === 'function' ? update(current) : update;
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(next)); } catch {}
    setSaveState(navigator.onLine === false ? 'offline' : 'dirty');
    return next;
  }), []);

  const save = useCallback(() => {
    clearTimeout(timer.current);
    if (navigator.onLine === false) { setSaveState('offline'); return; }
    setSaveState('saving');
    timer.current = setTimeout(() => setResumeState(current => {
      try {
        const saved = { ...current, revision: revision.current + 1 };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        localStorage.removeItem(PENDING_KEY);
        revision.current = saved.revision;
        setSaveState('saved');
        return saved;
      } catch { setSaveState('failed'); return current; }
    }), 350);
  }, []);

  useEffect(() => {
    if (!initialized.current) { initialized.current = true; return; }
    if (saveState === 'dirty') save();
  }, [resume, save, saveState]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { try { localStorage.setItem(APPEARANCE_KEY, appearance); } catch {} document.documentElement.dataset.appearance = appearance; }, [appearance]);
  useEffect(() => { try { localStorage.setItem(STEP_KEY, String(step)); } catch {} }, [step]);
  useEffect(() => {
    const sync = event => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try { if (JSON.parse(event.newValue).revision > revision.current) setSaveState('conflict'); } catch {}
    };
    const online = () => setSaveState(state => state === 'offline' ? 'dirty' : state);
    const offline = () => setSaveState(state => ['dirty', 'saving', 'failed'].includes(state) ? 'offline' : state);
    const leaving = event => { if (['dirty', 'saving', 'offline', 'failed', 'conflict'].includes(saveState)) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('storage', sync); window.addEventListener('online', online); window.addEventListener('offline', offline); window.addEventListener('beforeunload', leaving);
    return () => { window.removeEventListener('storage', sync); window.removeEventListener('online', online); window.removeEventListener('offline', offline); window.removeEventListener('beforeunload', leaving); };
  }, [saveState]);
  const reloadConflict = () => { const next = readDraft(); revision.current = next.revision; setResumeState(next); setSaveState('saved'); };
  const fixIssue = (section) => { setBuildSection(section === 'design' ? 'experience' : section); setStep(2); };

  return <div className="app"><ProgressHeader step={step} setStep={setStep} appearance={appearance} setAppearance={setAppearance}/>
    {saveState === 'failed' && <div role="alert" className="save-alert">Autosave failed. Your edit is retained in this tab. <button onClick={save}>Retry</button></div>}
    {saveState === 'offline' && <div role="status" className="save-alert warning-alert">Offline. Changes are pending safely in this browser.</div>}
    {saveState === 'conflict' && <div role="alert" className="save-alert warning-alert">A newer version was saved in another tab. <button onClick={reloadConflict}>Load newer version</button> <button onClick={() => setSaveState('dirty')}>Keep my version</button></div>}
    {step === 1 && <ChooseStep resume={resume} setResume={setResume} onContinue={() => setStep(2)}/>}
    {step === 2 && <BuildStep resume={resume} setResume={setResume} saveState={saveState} initialSection={buildSection} onNext={() => setStep(3)}/>}
    {step === 3 && <ReviewStep resume={resume} setResume={setResume} onFix={fixIssue}/>}
  </div>;
}

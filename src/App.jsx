
import React, { useMemo, useState } from 'react'
const BANK = [
  {q:'Which law bans kickbacks for referrals?', a:1, c:['TILA','RESPA','ECOA'], e:'RESPA Section 8 prohibits kickbacks and unearned fees.'},
  {q:'Which disclosure timing is 3 business days before closing?', a:0, c:['Closing Disclosure (CD)','Loan Estimate (LE)','CHARM booklet'], e:'TRID requires the CD 3 business days before consummation.'},
]
export default function App(){
  const [i,setI]=useState(0); const [sel,setSel]=useState(null); const [score,setScore]=useState(0); const done=i>=BANK.length;
  const q=BANK[i];
  return (<div style={{fontFamily:'system-ui, sans-serif',padding:20,maxWidth:720,margin:'0 auto'}}>
    <h1>NMLS Federal Law Quiz</h1>
    {done? (<h2>Score: {score}/{BANK.length}</h2>) : (<>
      <p><b>Q{i+1}.</b> {q.q}</p>
      {q.c.map((opt,idx)=>(
        <button key={idx} onClick={()=>setSel(idx)} style={{display:'block',margin:'6px 0',padding:'10px',width:'100%'}}>{opt}</button>
      ))}
      <div style={{marginTop:8, display:'flex', gap:8}}>
        <button onClick={()=>{ if(sel===null) return; if(sel===q.a) setScore(s=>s+1); setI(x=>x+1); setSel(null); }}>Submit</button>
        <button onClick={()=>{ setI(0); setSel(null); setScore(0) }}>Reset</button>
      </div>
    </>)}
    <p style={{marginTop:16, fontSize:12, color:'#555'}}>Built with Vite + React • SPA routing via Netlify <code>_redirects</code>.</p>
  </div>)
}

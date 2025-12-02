import React,{useState} from 'react'
import {data} from '../data.js'

export default function SubModule({module,sub,goHome}){
 const content=data[module][sub]
 const [answers,setAnswers]=useState({})
 const [submitted,setSubmitted]=useState(false)

 const select=(qi,oi)=> setAnswers({...answers,[qi]:oi})
 const score = submitted ? content.questions.reduce((a,q,i)=>a+(answers[i]==q.answer?1:0),0):null

 return (
  <div style={{padding:'20px'}}>
    <h2>{sub}</h2>
    <p>{content.summary}</p>

    {!submitted && content.questions.map((q,i)=>
      <div key={i} style={{marginBottom:'15px'}}>
        <p>{q.q}</p>
        {q.options.map((o,j)=>
          <button key={j} onClick={()=>select(i,j)}
            style={{
              margin:'5px',
              background:answers[i]==j?'#9370DB':'#6A0DAD',
              color:'white',border:'none',
              padding:'10px',borderRadius:'6px'
            }}>
            {o}
          </button>
        )}
      </div>
    )}

    {submitted &&
      <div>
        <h3>Your score: {score}/{content.questions.length}</h3>
        {content.questions.map((q,i)=>
          <div key={i} style={{marginBottom:'15px'}}>
            <p>{q.q}</p>
            {q.options.map((o,j)=>
              <span key={j} style={{
                margin:'5px',padding:'5px',
                background: q.answer==j?'green':(answers[i]==j?'red':'#6A0DAD'),
                color:'white',borderRadius:'4px'
              }}>{o}</span>
            )}
          </div>
        )}
      </div>
    }

    {!submitted &&
      <button onClick={()=>setSubmitted(true)}
        style={{marginTop:'20px',padding:'10px',background:'#8A2BE2',color:'white',border:'none',borderRadius:'8px'}}>
        Submit
      </button>
    }

    <button onClick={goHome}
      style={{marginTop:'20px',padding:'10px',background:'#6A0DAD',color:'white',border:'none',borderRadius:'8px'}}>
      Back to Home
    </button>
  </div>
 )
}

import React from 'react'

export default function ModuleView({module,openSub,goHome}){
 const subs={
  electricity:['Simple phenomena of magnetism','Electrical quantities','Electric circuits','Electrical safety','Electromagnetic effects'],
  nuclear:['The nuclear model of the atom','Radioactivity'],
  space:['Earth and the solar system','Stars and the universe']
 }
 const btn={display:'block',padding:'15px',margin:'10px',fontSize:'18px',background:'#5c056fff',color:'white',border:'none',borderRadius:'8px'}
 return (
  <div style={{padding:'20px'}}>
    <h2>{module.toUpperCase()}</h2>
    {subs[module].map((s,i)=><button key={i} style={btn} onClick={()=>openSub(module,s)}>{s}</button>)}
    <button style={btn} onClick={goHome}>Back to Home</button>
  </div>
 )
}

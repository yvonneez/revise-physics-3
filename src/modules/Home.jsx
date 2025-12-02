import React from 'react'

export default function Home({openModule}){
 const btn={display:'block',padding:'20px',margin:'20px',fontSize:'20px',background:'#5c056fff',color:'white',border:'none',borderRadius:'8px'}
 return (
  <div style={{padding:'20px'}}>
    <h1>Revise with me Part 3</h1>
    <h2>Select a Topic</h2>
    <button style={btn} onClick={()=>openModule('electricity')}>Electricity & Magnetism</button>
    <button style={btn} onClick={()=>openModule('nuclear')}>Nuclear Physics</button>
    <button style={btn} onClick={()=>openModule('space')}>Space Physics</button>
  </div>
 )
}

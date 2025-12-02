import React,{useState} from 'react'
import Home from './modules/Home.jsx'
import ModuleView from './modules/ModuleView.jsx'
import SubModule from './modules/SubModule.jsx'

export default function App(){
 const [state,setState]=useState({page:'home',module:null,sub:null})
 const openModule = m => setState({page:'module',module:m,sub:null})
 const openSub = (m,s)=> setState({page:'sub',module:m,sub:s})
 const goHome = ()=>setState({page:'home'})
 return (
  <div>
    {state.page==='home' && <Home openModule={openModule}/>}
    {state.page==='module' && <ModuleView module={state.module} openSub={openSub} goHome={goHome}/>}
    {state.page==='sub' && <SubModule module={state.module} sub={state.sub} goHome={goHome}/>}
    <footer style={{textAlign:'center',padding:'20px',opacity:0.8}}>
      Powered by Yvez Consult © 2025 Tel:234-9023581885
    </footer>
  </div>
 )
}

import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { CustomCursor, ScrollProgress } from './components/Effects'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
export type Theme='dark'|'light'
function getInitialTheme():Theme{try{const saved=localStorage.getItem('filip-portfolio-theme');if(saved==='light'||saved==='dark')return saved}catch{/* Storage may be disabled. */}return window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
export default function App(){const [theme,setTheme]=useState<Theme>(getInitialTheme);useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('filip-portfolio-theme',theme)}catch{/* Theme still works for this visit. */}},[theme]);return <div className="app"><ScrollProgress/><CustomCursor/><Navbar theme={theme} setTheme={setTheme}/><main><Hero/><About/><Skills/><Projects/><Contact/></main><Footer/></div>}

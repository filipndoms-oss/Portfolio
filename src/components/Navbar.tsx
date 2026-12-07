import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import type { Theme } from '../App'
import { content } from '../data/content'
const links=[{label:'About',id:'about'},{label:'Languages',id:'skills'},{label:'Projects',id:'projects'},{label:'Contact',id:'contact'}]
export function Navbar({theme,setTheme}:{theme:Theme;setTheme:(theme:Theme)=>void}) {
 const [open,setOpen]=useState(false); const reduce=useReducedMotion()
 const goTo=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:reduce?'auto':'smooth'});setOpen(false)}
 return <header className="nav-wrap"><nav className="nav glass" aria-label="Main navigation"><button className="brand" onClick={()=>goTo('top')} aria-label={`${content.name}, back to top`}><span className="brand-mark">FD</span><span>Filip Doms<span className="brand-dot">.</span></span></button><div className="nav-links">{links.map(x=><a href={`#${x.id}`} key={x.id}>{x.label}</a>)}</div><div className="nav-actions"><button className="icon-button theme-toggle" aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button><a className="nav-cta" href="#contact">Say hello <span aria-hidden="true">↗</span></a><button className="icon-button menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button></div><AnimatePresence>{open&&<motion.div className="mobile-menu" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} transition={{duration:reduce?0:.25}}>{links.map((x,i)=><motion.a key={x.id} href={`#${x.id}`} onClick={e=>{e.preventDefault();goTo(x.id)}} initial={reduce?false:{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:reduce?0:i*.04}}>{x.label}<span>0{i+1}</span></motion.a>)}</motion.div>}</AnimatePresence></nav></header>
}

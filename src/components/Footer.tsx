import { ArrowUp } from 'lucide-react'
import { content } from '../data/content'
export function Footer(){return <footer className="footer"><div className="section-shell footer-inner"><a className="footer-brand" href="#top"><span className="brand-mark">FD</span><span>{content.name}<small>{content.footerNote}</small></span></a><span className="copyright">© {new Date().getFullYear()} {content.name}</span><a className="back-top" href="#top">BACK TO TOP <span><ArrowUp size={14}/></span></a></div></footer>}

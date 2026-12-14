import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import profileImage from '../assets/image.jpg'
import { content } from '../data/content'
import { RoleTicker } from './RoleTicker'
import './Hero.css'

export function Hero() {
  const reduce = useReducedMotion()
  const letters = content.name.split('')
  const reveal = {
    hidden: { opacity: 0, y: 48 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: reduce ? 0 : 0.22 + i * 0.035,
        duration: reduce ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  }

  return (
    <section className="hero section-shell" id="top" aria-labelledby="hero-title">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-orb orb-one" aria-hidden="true" />
      <div className="hero-orb orb-two" aria-hidden="true" />

      <motion.div className="hero-copy" initial="hidden" animate="show">
        <motion.div className="eyebrow" variants={reveal} custom={0}>
          <span className="status-dot" /> HELLO, I’M A STUDENT <span className="eyebrow-line" />
        </motion.div>

        <h1 id="hero-title" aria-label={content.name}>
          {letters.map((c, i) => (
            <motion.span aria-hidden="true" key={`${c}-${i}`} variants={reveal} custom={i + 1}>
              {c === ' ' ? '\u00a0' : c}
            </motion.span>
          ))}
        </h1>

        <motion.p className="hero-lede" variants={reveal} custom={content.name.length + 1}>
          Curious about <span>what’s next.</span>
          <br />
          Learning as I go.
        </motion.p>

        <motion.div className="hero-role" variants={reveal} custom={content.name.length + 1.5}>
          RIGHT NOW: <RoleTicker />
        </motion.div>

        <motion.div className="hero-meta" variants={reveal} custom={content.name.length + 2}>
          <span className="meta-rule" />
          <MapPin size={14} />
          <span>{content.location}</span>
          <span className="meta-separator">·</span>
          <span>{content.role}</span>
        </motion.div>

        <motion.div className="hero-buttons" variants={reveal} custom={content.name.length + 3}>
          <a className="button button-primary" href="#projects">
            See my projects <ArrowUpRight size={16} />
          </a>
          <a className="button button-quiet" href="#contact">
            Contact me <span className="button-arrow">↗</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-aside"
        initial={reduce ? false : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: reduce ? 0 : 0.55, duration: reduce ? 0 : 0.7 }}
      >
        <div className="avatar-orbit">
          <span className="orbit orbit-a" />
          <span className="orbit orbit-b" />
          <span className="avatar">
            <img className="avatar-photo" src={profileImage} alt={`Portrait of ${content.name}`} />
          </span>
          <span className="orbit-star">✳</span>
        </div>
        <p className="aside-caption">
          A little about
          <br />
          me, in progress.
        </p>
        <span className="aside-index">01 — 04</span>
      </motion.div>

      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-cue-icon">
          <ArrowDown size={14} />
        </span>
      </a>
      <div className="hero-side-label">BRATISLAVA · SLOVAKIA</div>
    </section>
  )
}
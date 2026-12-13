
'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight, ArrowDown, ArrowUp, Sun, Moon,
  Menu, X, Github, Linkedin, Code2, Layers, Terminal, Mail
} from 'lucide-react';

import { projects, skills, github, linkedin } from '../lib/data';
import Visual from './visual';

export function Header() {
  const [theme, setTheme] = useState('dark');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark');
  }, []);

  function toggle() {
    const t = theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    document.documentElement.dataset.theme = t;
    localStorage.setItem('theme', t);
  }

  return (
    <header>
      <nav className="nav wrap">
       <a className="brand" href="/" aria-label="Home">VY</a>

        <div className={'navlinks ' + (open ? 'open' : '')}>
          {['Work', 'About', 'Skills', 'Contact'].map(x => (
            <a
              key={x}
              href={'/#' + x.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {x}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="icon-btn"
            aria-label="Toggle color theme"
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}
          </button>

          <button
            className="icon-btn mobile-menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap mega-footer">
      <div className="footer-main">
        <div className="footer-signature">
          <span>Vineet</span>
          <em>Yadav.</em>
        </div>

        <div className="footer-right">
          <nav className="footer-nav">
            <a href="/#about">About</a>
            <a href="/#work">Projects</a>
            <a href="/#skills">Skills</a>
            <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a href="/#contact">Contact</a>
          </nav>

          <div className="footer-socials">
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={21}/>
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={21}/>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Vineet Yadav.
          Built with Next.js and TypeScript.
        </span>

        <a className="footer-top" href="#top" aria-label="Back to top">
          <ArrowUp size={23}/>
        </a>
      </div>
    </footer>
  );
}

export default function Site() {
  const [filter, setFilter] = useState('All');

  return (
    <>
      <Header/>

      <main id="top" className="wrap">

        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-copy">
            <h1>Vineet <br/><em>Yadav.</em></h1>

            <p className="intro">
              <strong>Computer Science Student | Full-Stack Developer | AI &amp; Computer Vision Enthusiast.</strong>
              {' '}I build thoughtful software and explore what’s possible
              with artificial intelligence.
            </p>

            <div className="actions">
              <a className="primary" href="#work">
                Explore my work <ArrowDown size={17}/>
              </a>

              <a
                className="secondary"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18}/> GitHub <ArrowUpRight size={15}/>
              </a>
            </div>
          </div>

          {/* ANIMATED PORTRAIT */}
          <div className="hero-art">
            <div className="orbit orbit1" aria-hidden="true"><span className="satellite"/></div>
            <div className="orbit orbit2" aria-hidden="true"><span className="satellite"/></div>
            <div className="core">
              <img src="/profile.jpg" alt="Vineet Yadav"/>
            </div>
          </div>
        </section>

        <div className="strip">
          <span><Layers size={18}/> Full-stack engineering</span>
          <span><Terminal size={18}/> Python development</span>
          <span><Code2 size={18}/> AI & computer vision</span>
        </div>

        {/* PROJECTS SECTION */}
        <section id="work" className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">01 / SELECTED WORK</div>
              <h2>Ideas into <em>applications.</em></h2>
            </div>

            <div className="filters" aria-label="Filter projects">
              {['All', 'AI', 'Web', 'Desktop'].map(x => (
                <button
                  key={x}
                  aria-pressed={filter === x}
                  className={filter === x ? 'active' : ''}
                  onClick={() => setFilter(x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>

          <div className="projects">
            {projects
              .filter(p => filter === 'All' || p.group === filter)
              .map(p => (
                <article
                  className="project"
                  key={p.slug}
                  style={{ '--project': p.color } as React.CSSProperties}
                >
                  <a
                    href={'/projects/' + p.slug}
                    className="visual-link"
                    aria-label={'Explore ' + p.name}
                  >
                    <Visual slug={p.slug}/>
                  </a>

                  <div className="project-body">
                    <div className="project-meta">
                      <span>{p.category}</span>
                      <span>{p.number} / {String(projects.length).padStart(2,'0')}</span>
                    </div>

                    <a
                      className="project-title"
                      href={'/projects/' + p.slug}
                    >
                      <h3>{p.name}</h3>
                      <ArrowUpRight size={23}/>
                    </a>

                    <p>{p.description}</p>

                    <div className="tags">
                      {p.stack.slice(0, 5).map(s => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {p.repo && <a
                        href={github + '/' + p.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={16}/> Source
                      </a>}

                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live site <ArrowUpRight size={15}/>
                        </a>
                      )}

                      {p.release && <a href={p.release} target="_blank" rel="noreferrer">Windows release <ArrowUpRight size={15}/></a>}
                      <a href={'/projects/' + p.slug}>
                        Case study <ArrowUpRight size={15}/>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section about">
          <div>
            <div className="eyebrow">02 / ABOUT ME</div>
            <h2>Always curious.<br/><em>Always building.</em></h2>
          </div>

          <div>
            <p className="large-copy">
              I'm a Computer Science student who enjoys turning ideas
              into useful software. My work spans web applications,
              database-driven systems and computer vision.
            </p>

            <p>
              I learn by building, testing and improving real projects.
              I'm especially interested in how thoughtful interfaces,
              reliable backends and intelligent systems can work together.
            </p>

            <a className="text-link" href={github}>
              Explore my GitHub <ArrowUpRight size={17}/>
            </a>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section">
          <div className="eyebrow">03 / TOOLKIT</div>
          <h2>What I <em>work with.</em></h2>

          <div className="skills">
            {skills.map(([name, ...items], i) => (
              <div className="skill" key={name}>
                <small>0{i + 1}</small>
                <h3>{name}</h3>

                <div className="tags">
                  {items.map(s => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section contact">
          <div className="eyebrow">04 / GET IN TOUCH</div>

          <h2>Let's build<br/><em>something.</em></h2>

          <p>
            Interested in software, computer vision or a new project?
            Connect with me.
          </p>

          <div className="actions">
            <a className="secondary" href="mailto:vineetyadavv48@gmail.com">
              <Mail size={18}/> Email Me
            </a>

            <a
              className="primary"
              href={linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18}/> LinkedIn <ArrowUpRight size={16}/>
            </a>

            <a
              className="secondary"
              href={github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18}/> GitHub
            </a>
          </div>
        </section>

      </main>

      <Footer/>
    </>
  );
}

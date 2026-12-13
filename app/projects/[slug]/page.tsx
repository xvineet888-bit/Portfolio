import {cases} from '../../../lib/cases';
import {notFound} from 'next/navigation';
import {ArrowLeft,ArrowUpRight,Github} from 'lucide-react';
import {projects,github} from '../../../lib/data';
import {Header,Footer} from '../../../components/site';
import Visual from '../../../components/visual';
import type {ReactNode} from 'react';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:slug==='jarvis'?'JARVIS — AI-Powered Desktop Assistant':projects.find(p=>p.slug===slug)?.name||'Project'}}
function Chapter({n,title,children}:{n:string;title:string;children:ReactNode}){return <section className="case-chapter" id={'chapter-'+n}><span className="case-number">{n}</span><div className="case-content"><h2>{title}</h2>{children}</div></section>}
function Points({items}:{items:string[]}){return <ul className="case-points">{items.map(x=><li key={x}>{x}</li>)}</ul>}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=projects.find(p=>p.slug===slug);const c=cases[slug];if(!p||!c)notFound();const repo=github+'/'+p.repo;
 return <><Header/><main id="top" className="wrap detail case-study">
 <a className="text-link" href="/#work"><ArrowLeft size={17}/> All projects</a><div className="eyebrow">PROJECT {p.number} / {p.category}</div><h1>{p.name}<em>.</em></h1><p className="intro">{p.description}</p><div className="actions">{p.release&&<a className="secondary" href={p.release}>Windows release <ArrowUpRight size={17}/></a>}{p.repo&&<a className="primary" href={repo}><Github size={18}/> Source code</a>}{p.live&&<a className="secondary" href={p.live}>Live website <ArrowUpRight size={17}/></a>}</div><div className="detail-visual"><Visual slug={p.slug}/></div><p className="case-note">{c.note}</p>
 <nav className="case-nav" aria-label="Case study sections">{['Overview','Problem','Solution','Architecture','Implementation','Data workflow','Security','Challenges','Future'].map((x,i)=><a key={x} href={'#chapter-0'+(i+1)}>{x}</a>)}</nav>
 <Chapter n="01" title="Project overview"><p>{c.overview}</p></Chapter>
 <Chapter n="02" title="Problem statement"><p>{c.problem}</p></Chapter>
 <Chapter n="03" title="Proposed solution"><p>{c.solution}</p></Chapter>
 <Chapter n="04" title="System architecture"><div className="case-layers">{c.layers.map(([title,body],i)=><article className="case-panel" key={title}><small>LAYER 0{i+1}</small><h3>{title}</h3><p>{body}</p></article>)}</div><div className="pipeline">{p.pipeline.map((x,i)=><div key={x}><small>0{i+1}</small>{x}</div>)}</div></Chapter>
 <Chapter n="05" title="Technical implementation">{c.implementation.map(([title,body])=><article className="case-implementation" key={title}><h3>{title}</h3><p>{body}</p></article>)}</Chapter>
 <Chapter n="06" title={p.release?"Command and data flow":p.repo?"Database and data workflow":"Data workflow"}><p>{c.workflow}</p></Chapter>
 <Chapter n="07" title="Security considerations"><Points items={c.security}/></Chapter>
 <Chapter n="08" title="Technical challenges"><Points items={c.challenges}/></Chapter>
 <Chapter n="09" title="Limitations and future improvements"><div className="case-grid"><article className="case-panel"><h3>Limitations</h3><Points items={c.limitations}/></article><article className="case-panel"><h3>Future improvements</h3><Points items={c.future}/></article></div></Chapter>
 <section className="section"><h2>Core functionality</h2><div className="feature-grid">{c.features.map(x=><div key={x}><span>✓</span>{x}</div>)}</div><h2>Technology stack</h2><div className="tags">{c.stack.map(x=><span key={x}>{x}</span>)}</div></section>
 {c.screens&&<section className="section"><h2>{p.release?'Interface preview':'Application screenshots'}</h2><div className="case-gallery">{c.screens.map(([file,label])=>{const url=p.release?'/projects/'+file:'https://raw.githubusercontent.com/xvineet888-bit/'+p.repo+'/main/docs/screenshots/'+file;return <figure key={file}><a href={url} target="_blank" rel="noreferrer"><img src={url} alt={label} loading="lazy"/></a><figcaption>{label}{!p.release&&' · repository screenshot'}</figcaption></figure>})}</div></section>}
 <section className="section"><h2>{p.repo?"Repository and deployment":"Try CineSoul"}</h2>{p.repo&&<p>Explore the repository for source, setup instructions and documented limitations.{!c.screens?' The cover is conceptual artwork, not an application screenshot.':''}</p>}<div className="actions">{p.release&&<a className="secondary" href={p.release}>Windows release <ArrowUpRight size={17}/></a>}{p.repo&&<a className="primary" href={repo}><Github size={18}/> View source code</a>}{p.live&&<a className="secondary" href={p.live}>View live website <ArrowUpRight size={17}/></a>}</div></section><a className="text-link" href="/#work">Explore other projects <ArrowUpRight size={18}/></a></main><Footer/></>}

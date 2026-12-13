export default function Visual({slug}:{slug:string}) {
 if(slug==="jarvis") return <figure className="project-art jarvis-art"><img src="/projects/jarvis.jpg" alt="JARVIS home screen with voice controls and illustrated shortcuts" loading="lazy"/></figure>;
 if(slug==="cinesoul") return <figure className="project-art"><img src="/projects/cinesoul.webp" alt="CineSoul homepage featuring Avengers: Doomsday, mood search and film suggestions" loading="lazy"/><figcaption>CineSoul · Live homepage</figcaption></figure>;
 return <figure className="project-art"><img src={'/projects/'+slug+'.webp'} alt="Conceptual artwork for the project" loading="lazy"/><figcaption>Concept artwork · not an application screenshot</figcaption></figure>
}

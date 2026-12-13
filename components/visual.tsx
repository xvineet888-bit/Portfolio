export default function Visual({slug}:{slug:string}) {
 if(slug==="cinesoul") return <figure className="project-art"><img src="/projects/cinesoul.webp" alt="CineSoul discovery page and movie recommendations" loading="lazy"/><figcaption>CineSoul discovery page</figcaption></figure>;
 return <figure className="project-art"><img src={'/projects/'+slug+'.webp'} alt="Conceptual artwork for the project" loading="lazy"/><figcaption>Concept artwork · not an application screenshot</figcaption></figure>
}

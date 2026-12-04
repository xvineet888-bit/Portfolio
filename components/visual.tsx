export default function Visual({slug}:{slug:string}) {
 return <figure className="project-art"><img src={'/projects/'+slug+'.webp'} alt="Conceptual artwork for the project" loading="lazy"/><figcaption>Concept artwork · not an application screenshot</figcaption></figure>
}

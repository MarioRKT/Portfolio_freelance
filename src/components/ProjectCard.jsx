// Carte d'un projet, utilisée sur l'accueil et sur la page Projets
export default function ProjectCard({ project }) {
  return (
    <article className="card bg-base-200 shadow-md overflow-hidden group h-full">
      <figure className="aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </figure>
      <div className="card-body">
        <span className="badge badge-accent">{project.category}</span>
        <h3 className="card-title text-xl mt-2">{project.name}</h3>
        <p className="text-base-content/70">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map((tech) => (
            <span key={tech} className="badge badge-outline badge-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

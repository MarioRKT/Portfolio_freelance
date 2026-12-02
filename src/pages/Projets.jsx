import { useState } from "react";
import { projects } from "../data/projets";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

const ALL = "Tous";

// Section des projets (id="projets")
export default function Projets() {
  const [filter, setFilter] = useState(ALL);

  // Les catégories des filtres sont déduites automatiquement de projets.js
  const categories = [ALL, ...new Set(projects.map((p) => p.category))];
  const visibleProjects = filter === ALL ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projets" className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          label="Projets"
          title="Quelques réalisations"
          subtitle="Des projets concrets menés pour des entreprises et des institutions."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`btn btn-sm ${filter === category ? "btn-accent" : "btn-ghost"}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

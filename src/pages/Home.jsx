import { ArrowRight } from "lucide-react";
import { profile, stack } from "../data/profile";

// Section d'accueil (id="accueil")
export default function Home() {
  return (
    <section id="accueil" className="min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <div className="badge badge-accent badge-outline gap-2 py-3 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Disponible pour de nouveaux projets
          </div>

          <p className="text-lg text-base-content/70">
            Bonjour, je suis <span className="text-accent font-semibold">{profile.name}</span>
          </p>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mt-2">
            Je crée des applications web et des boutiques en ligne qui font
            <span className="text-accent"> avancer votre activité</span>
          </h1>
          <p className="mt-6 text-lg text-base-content/70 max-w-xl">
            {profile.role}, j'accompagne les entreprises en France et à l'international dans la création
            de sites, d'applications métier et de solutions e-commerce, de l'idée jusqu'à la mise en ligne.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#contact" className="btn btn-accent btn-lg">
              Démarrer un projet <ArrowRight size={18} />
            </a>
            <a href="#projets" className="btn btn-outline btn-lg">
              Voir mes projets
            </a>
          </div>

          <div className="flex flex-wrap gap-2 mt-10">
            {stack.map((tech) => (
              <span key={tech} className="badge badge-ghost py-3">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-accent/20 blur-2xl"></div>
            <img
              src={profile.photo}
              alt={`Photo de ${profile.name}`}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover ring-4 ring-accent ring-offset-4 ring-offset-base-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

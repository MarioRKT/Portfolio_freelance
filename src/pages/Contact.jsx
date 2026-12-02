import { Clock, Globe2, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

// Informations affichées sous le bouton e-mail
const infos = [
  { icon: Globe2, text: "Clients en France et à l'international" },
  { icon: Clock, text: `Fuseau horaire ${profile.timezone}` },
];

// Section de contact (id="contact")
export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-base-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="card bg-base-100 shadow-xl border border-accent/30">
          <div className="card-body items-center text-center p-8 md:p-14">
            <span className="text-accent font-semibold uppercase tracking-widest text-sm">Contact</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">Vous avez un projet en tête ?</h2>
            <p className="mt-4 text-base-content/70 max-w-xl">
              Parlons-en. Décrivez-moi votre besoin et je vous réponds sous {profile.responseTime} avec une
              première proposition.
            </p>

            <a href={`mailto:${profile.email}`} className="btn btn-accent btn-lg mt-8">
              <Mail size={20} /> {profile.email}
            </a>

            <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-base-content/70">
              {infos.map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-2">
                  <Icon size={18} className="text-accent" /> {text}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-8">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-circle btn-outline hover:btn-accent" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-circle btn-outline hover:btn-accent" aria-label="GitHub">
                <GithubIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

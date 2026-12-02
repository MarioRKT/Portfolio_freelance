import { CheckCircle2 } from "lucide-react";
import { profile, stack } from "../data/profile";
import { about, strengths } from "../data/apropos";

// Section À propos (id="a-propos")
export default function APropos() {
  return (
    <section id="a-propos" className="py-24">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-2 flex justify-center">
          <img
            src={profile.photo}
            alt={`Photo de ${profile.name}`}
            className="w-64 h-64 md:w-72 md:h-72 rounded-2xl object-cover ring-4 ring-accent ring-offset-4 ring-offset-base-100"
          />
        </div>

        <div className="lg:col-span-3">
          <span className="text-accent font-semibold uppercase tracking-widest text-sm">À propos</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">{about.title}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base-content/70">
              {paragraph}
            </p>
          ))}
          <div className="flex flex-wrap gap-2 mt-6">
            {stack.map((tech) => (
              <span key={tech} className="badge badge-outline badge-accent">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-20">
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">Pourquoi travailler avec moi</h3>
        <ul className="grid sm:grid-cols-2 gap-4">
          {strengths.map((item) => (
            <li key={item} className="flex gap-3 items-start bg-base-200 rounded-box p-4 shadow-sm">
              <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { useState } from "react";
import { faq } from "../data/faq";
import SectionTitle from "../components/SectionTitle";

const ALL = "Toutes";

// Section FAQ (id="faq"), alimentée par data/faq.js
export default function Faq() {
  const [filter, setFilter] = useState(ALL);

  // Les filtres sont déduits automatiquement des catégories de faq.js
  const categories = [ALL, ...new Set(faq.map((item) => item.category))];
  const visibleItems = filter === ALL ? faq : faq.filter((item) => item.category === filter);

  return (
    <section id="faq" className="py-24 bg-base-200">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle
          label="FAQ"
          title="Questions fréquentes"
          subtitle="Vous êtes une PME, une startup, un restaurant ou un e-commerçant ? Voici les réponses aux questions qu'on me pose le plus souvent."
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

        <div className="space-y-3">
          {visibleItems.map((item) => (
            <div key={item.id} className="collapse collapse-plus bg-base-100 border border-base-300">
              {/* Les boutons radio partagent le même "name" : une seule réponse ouverte à la fois */}
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title font-semibold pr-12">{item.question}</div>
              <div className="collapse-content text-base-content/70">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-base-content/70">
          Vous ne trouvez pas votre réponse ?{" "}
          <a href="#contact" className="link link-accent font-semibold">
            Posez-moi directement votre question
          </a>
        </p>
      </div>
    </section>
  );
}

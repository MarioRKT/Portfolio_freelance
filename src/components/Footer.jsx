import { ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { navigation } from "../data/navigation";
import { activeContacts } from "../data/contacts";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="bg-base-300 text-base-content">
      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-3">
        {/* Marque */}
        <div>
          <a href="#accueil" aria-label="MARIO DEV, retour à l'accueil" className="inline-block">
            <Logo size={38} />
          </a>
          <p className="mt-4 text-sm text-base-content/70 max-w-xs">
            {profile.role}. Sites vitrines, applications web et boutiques e-commerce pour les entreprises
            en France et à l'international.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Liens du pied de page">
          <h2 className="font-semibold mb-4">Navigation</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-base-content/70 hover:text-accent transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacts, alimentés par data/contacts.js */}
        <div>
          <h2 className="font-semibold mb-4">Me contacter</h2>
          <ul className="space-y-2 text-sm">
            {activeContacts.map(({ id, label, value, href, icon: Icon }) => (
              <li key={id}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-base-content/70 hover:text-accent transition-colors"
                  aria-label={`${label} : ${value}`}
                >
                  <Icon size={18} className="text-accent shrink-0" />
                  <span className="break-all">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Barre du bas : copyright et retour en haut */}
      <div className="border-t border-base-content/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between gap-4">
          <p className="text-sm text-base-content/70">
            © {new Date().getFullYear()} <span className="text-accent font-semibold">{profile.brand}</span>. Tous droits réservés.
          </p>
          <a
            href="#accueil"
            className="btn btn-accent btn-circle"
            aria-label="Remonter en haut de la page"
            title="Remonter en haut"
          >
            <ArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

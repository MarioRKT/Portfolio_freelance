import { useEffect, useState } from "react";
import { navigation } from "../data/navigation";
import { profile } from "../data/profile";

// Style d'un lien selon qu'il est actif (couleur accent de Dracula)
// Le "!" force la priorité sur le style par défaut de menu-active dans DaisyUI
const linkClass = (isActive) =>
  isActive ? "menu-active bg-accent! text-accent-content! font-semibold" : "hover:text-accent";

export default function Navbar() {
  const [active, setActive] = useState("accueil");
  const [first, ...rest] = profile.brand.split("-");

  // Met à jour le menu actif selon la section visible pendant le défilement.
  // Toutes les sections sont observées, même celles sans lien (comme "methode") :
  // quand on les traverse, aucun menu n'est actif, ce qui évite d'en surligner un mauvais.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    setActive(id);
    // Ferme le menu déroulant mobile de DaisyUI
    document.activeElement?.blur();
  };

  const renderLinks = () =>
    navigation.map(({ id, label }) => (
      <li key={id}>
        <a
          href={`#${id}`}
          onClick={() => handleClick(id)}
          className={linkClass(active === id)}
          aria-current={active === id ? "true" : undefined}
        >
          {label}
        </a>
      </li>
    ));

  return (
    <header className="sticky top-0 z-50 bg-base-200/90 backdrop-blur shadow-md">
      <nav className="navbar max-w-7xl mx-auto px-4">
        {/* Gauche : menu mobile + logo */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" aria-label="Ouvrir le menu">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-md dropdown-content bg-base-200 rounded-box z-10 mt-3 w-56 p-2 shadow-lg">
              {renderLinks()}
            </ul>
          </div>

          <a href="#accueil" onClick={() => handleClick("accueil")} className="btn btn-ghost text-xl font-bold tracking-wide">
            <span className="text-accent">{first}</span>
            <span>-{rest.join("-")}</span>
          </a>
        </div>

        {/* Centre : menus (à partir de lg) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 font-medium">{renderLinks()}</ul>
        </div>

        {/* Droite : bouton d'action */}
        <div className="navbar-end">
          <a href="#contact" onClick={() => handleClick("contact")} className="btn btn-accent">
            Me contacter
          </a>
        </div>
      </nav>
    </header>
  );
}

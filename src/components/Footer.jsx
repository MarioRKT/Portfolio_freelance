import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="footer footer-center gap-4 p-8 bg-base-300 text-base-content/70">
      <div className="flex gap-3">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent" aria-label="LinkedIn">
          <LinkedinIcon />
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent" aria-label="GitHub">
          <GithubIcon />
        </a>
      </div>
      <p>
        © {new Date().getFullYear()} <span className="text-accent font-semibold">{profile.brand}</span>. Tous droits réservés.
      </p>
    </footer>
  );
}

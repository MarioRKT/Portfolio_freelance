// Titre de section réutilisé sur toutes les pages
// "as" permet d'utiliser un h1 en haut d'une page et un h2 ailleurs
export default function SectionTitle({ label, title, subtitle, as: Heading = "h2" }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <span className="text-accent font-semibold uppercase tracking-widest text-sm">{label}</span>
      <Heading className="text-3xl md:text-4xl font-bold mt-3">{title}</Heading>
      {subtitle && <p className="mt-4 text-base-content/70">{subtitle}</p>}
    </div>
  );
}

import { CheckCircle2 } from "lucide-react";

// Carte d'un service. "compact" masque la liste des fonctionnalités (utile sur l'accueil)
export default function ServiceCard({ service, compact = false }) {
  const Icon = service.icon;

  return (
    <div className="card bg-base-100 shadow-md border border-base-300 hover:border-accent transition-colors h-full">
      <div className="card-body">
        <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-2">
          <Icon size={26} />
        </div>
        <h3 className="card-title text-xl">{service.title}</h3>
        <p className="text-base-content/70">{service.description}</p>

        {!compact && (
          <ul className="mt-4 space-y-2">
            {service.features.map((feature) => (
              <li key={feature} className="flex gap-2 items-start">
                <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

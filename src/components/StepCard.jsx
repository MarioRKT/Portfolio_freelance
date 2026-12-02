// Carte d'une étape de la méthode de travail
export default function StepCard({ step, index }) {
  const Icon = step.icon;

  return (
    <div className="card bg-base-100 shadow-md h-full">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center">
            <Icon size={24} />
          </div>
          <span className="text-4xl font-bold text-base-content/15">0{index + 1}</span>
        </div>
        <h3 className="card-title mt-3">{step.title}</h3>
        <p className="text-sm text-base-content/70">{step.text}</p>
      </div>
    </div>
  );
}

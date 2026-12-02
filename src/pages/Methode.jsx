import { steps } from "../data/methode";
import SectionTitle from "../components/SectionTitle";
import StepCard from "../components/StepCard";

// Section de la méthode de travail (id="methode")
export default function Methode() {
  return (
    <section id="methode" className="py-24 bg-base-200">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          label="Méthode"
          title="Comment se déroule une collaboration"
          subtitle="Un processus simple et transparent, où que vous soyez dans le monde."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

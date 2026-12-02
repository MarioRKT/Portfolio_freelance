import { services } from "../data/services";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";

// Section des services (id="services")
export default function Services() {
  return (
    <section id="services" className="py-24 bg-base-200">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          label="Services"
          title="Comment je peux vous aider"
          subtitle="Des solutions web complètes, adaptées à la taille et aux besoins de votre entreprise."
        />
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

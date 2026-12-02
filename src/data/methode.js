import { MessageSquare, FileText, Code2, Rocket } from "lucide-react";

// Étapes d'une collaboration, pensées pour des clients à distance
export const steps = [
  {
    id: 1,
    icon: MessageSquare,
    title: "Découverte",
    text: "Un premier appel en visio pour comprendre votre activité, vos objectifs et vos contraintes.",
  },
  {
    id: 2,
    icon: FileText,
    title: "Proposition",
    text: "Un devis clair avec le périmètre, le planning et le budget, validé ensemble avant de commencer.",
  },
  {
    id: 3,
    icon: Code2,
    title: "Développement",
    text: "Des points réguliers et des démonstrations en ligne pour suivre l'avancement à chaque étape.",
  },
  {
    id: 4,
    icon: Rocket,
    title: "Livraison et suivi",
    text: "Mise en ligne, documentation et accompagnement après le lancement pour faire évoluer votre projet.",
  },
];

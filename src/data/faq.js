// Questions fréquentes affichées dans la section FAQ.
// Pour ajouter une question : copier un objet, changer l'id, la catégorie, la question et la réponse.
// Les filtres de la section sont créés automatiquement à partir des catégories.
// Pense à relire les réponses sur les délais, le paiement et la propriété du code
// pour qu'elles correspondent exactement à tes conditions.
export const faq = [
  // ===== Général =====
  {
    id: 1,
    category: "Général",
    question: "Travaillez-vous avec des clients à l'étranger ?",
    answer:
      "Oui. Je travaille entièrement à distance avec des clients en France et à l'international. Les échanges se font par e-mail, visio ou messagerie, et j'adapte mes disponibilités à votre fuseau horaire pour les réunions importantes.",
  },
  {
    id: 2,
    category: "Général",
    question: "Combien coûte un projet ?",
    answer:
      "Le prix dépend de la taille du projet et des fonctionnalités dont vous avez besoin. Après un premier échange gratuit, je vous envoie un devis détaillé avec le périmètre, le planning et le budget, sans engagement de votre part.",
  },
  {
    id: 3,
    category: "Général",
    question: "Combien de temps faut-il pour réaliser mon projet ?",
    answer:
      "Un site vitrine se réalise plus rapidement qu'une application métier ou une boutique en ligne complète. Le délai exact est fixé dans le devis, et vous suivez l'avancement grâce à des démonstrations régulières.",
  },
  {
    id: 4,
    category: "Général",
    question: "Comment se passe le paiement ?",
    answer:
      "Les modalités sont précisées dans le devis. En général, un acompte est versé au démarrage et le solde à la livraison. Pour les clients à l'étranger, nous choisissons ensemble un moyen de paiement international adapté.",
  },
  {
    id: 5,
    category: "Général",
    question: "Serai-je propriétaire de mon site et de son code ?",
    answer:
      "Oui. Une fois le projet payé, le site, son code et son contenu vous appartiennent. Je vous remets aussi les accès et la documentation nécessaires pour que vous restiez libre de le faire évoluer.",
  },
  {
    id: 6,
    category: "Général",
    question: "Que se passe-t-il après la mise en ligne ?",
    answer:
      "Je reste disponible pour corriger les éventuels problèmes, mettre à jour le site et ajouter de nouvelles fonctionnalités. Un suivi de maintenance régulier peut aussi être mis en place selon vos besoins.",
  },

  // ===== PME =====
  {
    id: 7,
    category: "PME",
    question: "Pouvez-vous moderniser le site actuel de mon entreprise ?",
    answer:
      "Oui. Je peux refaire le design de votre site, améliorer sa vitesse, l'adapter au mobile et corriger ce qui ne fonctionne plus, tout en conservant le contenu qui vous est utile.",
  },
  {
    id: 8,
    category: "PME",
    question: "Pouvez-vous créer un outil pour gérer notre activité en interne ?",
    answer:
      "Oui. Je développe des applications métier sur mesure : gestion des stocks, des ventes, des clients ou des données, avec un tableau de bord et des accès différents selon les rôles de vos collaborateurs.",
  },

  // ===== Startups =====
  {
    id: 9,
    category: "Startups",
    question: "Pouvez-vous développer une première version (MVP) de mon application ?",
    answer:
      "Oui. Nous définissons ensemble les fonctionnalités essentielles pour lancer rapidement une première version, la tester auprès de vos utilisateurs et la faire évoluer ensuite selon leurs retours.",
  },
  {
    id: 10,
    category: "Startups",
    question: "L'application pourra-t-elle évoluer quand mon activité grandira ?",
    answer:
      "Oui. J'utilise des technologies éprouvées comme Laravel et React, avec un code structuré et documenté. Votre application peut donc recevoir de nouvelles fonctionnalités ou être reprise par une autre équipe sans repartir de zéro.",
  },

  // ===== Restaurants =====
  {
    id: 11,
    category: "Restaurants",
    question: "Que peut contenir le site de mon restaurant ?",
    answer:
      "Votre menu, vos horaires, vos photos, votre adresse avec une carte, et des liens vers la réservation, la commande en ligne ou vos réseaux sociaux. Le site est pensé avant tout pour le mobile, car c'est là que vos clients vous cherchent.",
  },
  {
    id: 12,
    category: "Restaurants",
    question: "Pourrai-je modifier mon menu et mes prix moi-même ?",
    answer:
      "Oui, si vous le souhaitez. Je peux mettre en place un espace d'administration simple pour modifier vos plats, vos prix et vos horaires sans connaissances techniques.",
  },

  // ===== E-commerce =====
  {
    id: 13,
    category: "E-commerce",
    question: "Sur quelle solution sera développée ma boutique en ligne ?",
    answer:
      "Cela dépend de la taille de votre catalogue et de vos besoins. J'ai de l'expérience sur Magento 2 et je développe aussi des boutiques sur mesure. Je vous conseille la solution la plus adaptée lors de notre premier échange.",
  },
  {
    id: 14,
    category: "E-commerce",
    question: "Mes clients pourront-ils payer en ligne ?",
    answer:
      "Oui. J'intègre des solutions de paiement sécurisées adaptées à votre pays et à celui de vos clients, ainsi que la gestion des commandes, des livraisons et des e-mails de confirmation.",
  },
  {
    id: 15,
    category: "E-commerce",
    question: "Pouvez-vous améliorer une boutique qui existe déjà ?",
    answer:
      "Oui. Je peux corriger les bugs, accélérer le chargement des pages, refaire le design et simplifier le parcours d'achat pour aider vos visiteurs à finaliser leur commande.",
  },
];

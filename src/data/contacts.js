import { Mail, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

// ============================================================
// Tous tes moyens de contact, au même endroit.
// - Pour modifier un contact : change "value" (texte affiché) et "href" (lien).
// - Pour masquer un contact : laisse "href" vide (""), il disparaît du site.
// - L'ordre du tableau est l'ordre d'affichage.
// Ce tableau alimente la section Contact et le pied de page.
// ============================================================
export const contacts = [
  {
    id: "email",
    label: "E-mail",
    value: "rakotoarimananamario6@gmail.com",
    href: "mailto:rakotoarimananamario6@gmail.com",
    icon: Mail,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+261 34 54 959 21",
    href: "https://wa.me/261345495921",
    icon: MessageCircle,
  },
  {
    id: "github",
    label: "GitHub",
    value: "MarioRKT",
    href: "https://github.com/MarioRKT",
    icon: GithubIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "",
    href: "", // à compléter : https://www.linkedin.com/in/ton-profil
    icon: LinkedinIcon,
  },
];

// Seulement les contacts qui ont un lien (LinkedIn reste caché tant que href est vide)
export const activeContacts = contacts.filter((contact) => contact.href);

// Numéro WhatsApp au format international sans "+" ni espaces (utilisé par le formulaire)
export const whatsappNumber = "261345495921";

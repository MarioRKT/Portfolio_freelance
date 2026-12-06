import { useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Send, TriangleAlert } from "lucide-react";
import { profile, projectTypes } from "../data/profile";
import { activeContacts, whatsappNumber } from "../data/contacts";

// Le formulaire est envoyé avec Netlify Forms : tu reçois chaque message par e-mail.
// Il doit porter le même nom que le formulaire déclaré dans public/__forms.html
const FORM_NAME = "contact";

const encode = (data) => new URLSearchParams(data).toString();

// Section de contact (id="contact")
export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  // Envoi par e-mail via Netlify Forms
  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    const data = Object.fromEntries(new FormData(formRef.current));

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": FORM_NAME, ...data }),
      });
      if (!response.ok) throw new Error(`Erreur ${response.status}`);
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  };

  // Envoi par WhatsApp : ouvre WhatsApp avec le message déjà rédigé
  const sendOnWhatsapp = () => {
    const form = formRef.current;
    if (!form.reportValidity()) return;

    const { name, email, projectType, message } = Object.fromEntries(new FormData(form));
    const text =
      `Bonjour Mario, je suis ${name} (${email}).\n` +
      `Type de projet : ${projectType}\n\n${message}`;

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-5 gap-12">
        {/* Colonne gauche : présentation et moyens de contact */}
        <div className="lg:col-span-2">
          <span className="text-accent font-semibold uppercase tracking-widest text-sm">Contact</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">Vous avez un projet en tête ?</h2>
          <p className="mt-4 text-base-content/70">
            Décrivez-moi votre besoin et je vous réponds sous {profile.responseTime} avec une première
            proposition. Vous pouvez aussi me contacter directement.
          </p>

          <ul className="mt-8 space-y-3">
            {activeContacts.map(({ id, label, value, href, icon: Icon }) => (
              <li key={id}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-box bg-base-200 hover:bg-base-300 transition-colors group"
                >
                  <span className="w-11 h-11 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-accent-content transition-colors">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-base-content/70">{label}</span>
                    <span className="block font-medium break-all">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* Colonne droite : formulaire */}
        <div className="lg:col-span-3">
          <div className="card bg-base-200 shadow-xl border border-accent/30">
            <form
              ref={formRef}
              name={FORM_NAME}
              onSubmit={handleSubmit}
              className="card-body gap-5 p-6 md:p-10"
            >
              {/* Champ piège invisible contre les robots (Netlify ignore les envois qui le remplissent) */}
              <p className="hidden">
                <label>
                  Ne pas remplir : <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Nom</span>
                  <input name="name" type="text" required autoComplete="name" placeholder="Votre nom" className="input w-full" />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">E-mail</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.com" className="input w-full" />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Type de projet</span>
                <select name="projectType" required defaultValue="" className="select w-full">
                  <option value="" disabled>
                    Choisissez une option
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Votre message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Parlez-moi de votre activité, de votre besoin et de vos délais."
                  className="textarea w-full"
                ></textarea>
              </label>

              {status === "success" && (
                <div role="status" className="alert alert-success">
                  <CheckCircle2 size={20} />
                  <span>Merci, votre message a bien été envoyé. Je vous réponds très vite.</span>
                </div>
              )}
              {status === "error" && (
                <div role="alert" className="alert alert-error">
                  <TriangleAlert size={20} />
                  <span>L'envoi n'a pas fonctionné. Réessayez ou écrivez-moi directement sur WhatsApp.</span>
                </div>
              )}

              {/* Mobile : boutons empilés en pleine largeur. À partir de sm : côte à côte, même largeur */}
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button type="submit" disabled={status === "sending"} className="btn btn-accent h-12 w-full sm:w-auto sm:flex-1">
                  {status === "sending" ? (
                    <span className="loading loading-spinner loading-sm"></span>
                  ) : (
                    <Send size={18} />
                  )}
                  Envoyer par e-mail
                </button>
                <button type="button" onClick={sendOnWhatsapp} className="btn btn-outline h-12 w-full sm:w-auto sm:flex-1">
                  <MessageCircle size={18} />
                  Envoyer sur WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

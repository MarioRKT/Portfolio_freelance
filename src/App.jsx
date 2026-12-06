import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Projets from "./pages/Projets";
import Methode from "./pages/Methode";
import APropos from "./pages/APropos";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";

// Portfolio en une seule page : chaque section porte un id
// (accueil, services, projets, methode, a-propos, faq, contact).
// Pour ajouter une section : créer le fichier dans pages/ et l'ajouter ici.
// Pour lui donner un lien dans la navbar, ajouter aussi son id dans data/navigation.js.
// "Methode" n'a volontairement pas de lien : le visiteur la découvre en défilant.
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Home />
        <Services />
        <Projets />
        <Methode />
        <APropos />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

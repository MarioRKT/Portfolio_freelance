import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Projets from "./pages/Projets";
import Methode from "./pages/Methode";
import APropos from "./pages/APropos";
import Contact from "./pages/Contact";

// Portfolio en une seule page : chaque section porte un id appelé par la navbar
// (accueil, services, projets, methode, a-propos, contact).
// Pour ajouter une section : créer le fichier dans pages/, l'ajouter ici,
// puis ajouter son id dans data/navigation.js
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
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

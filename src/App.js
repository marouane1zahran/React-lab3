import { Routes, Route, Link } from 'react-router-dom';
import EcranBienvenue from './Accueil';
import PresentationPlateforme from './Apropos';
import GestionnaireSession from './Connexion';

function App() {
  return (
    <div>
      <h1 className="titre">Mon Application React</h1>
      <nav>
        <Link to="/">Accueil</Link> |{" "}
        <Link to="/apropos">À propos</Link>
      </nav>
        <section>
    <h2>Sécurité et Accès</h2>
    <GestionnaireSession />
        </section>
      <Routes>
        <Route path="/" element={<EcranBienvenue/>} />
        <Route path="/apropos" element={<PresentationPlateforme />} />
      </Routes>
    </div>
  );
}

export default App;
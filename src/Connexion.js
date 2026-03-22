import { useState } from 'react';

const GestionnaireSession = () => {
  const [estAuthentifie, setEstAuthentifie] = useState(false);

  const basculerStatut = () => {
    setEstAuthentifie(etatPrecedent => !etatPrecedent);
  };

  return (
    <section style={{ 
      padding: '20px', 
      borderRadius: '12px', 
      backgroundColor: estAuthentifie ? '#e8f5e9' : '#ffebee',
      border: `1px solid ${estAuthentifie ? '#4caf50' : '#f44336'}`,
      transition: 'all 0.3s ease'
    }}>
      <header>
        <h3 style={{ color: estAuthentifie ? '#2e7d32' : '#c62828' }}>
          Statut du compte : {estAuthentifie ? 'Session Active' : 'Session Fermée'}
        </h3>
      </header>

      <article style={{ margin: '15px 0' }}>
        <p>
          {estAuthentifie 
            ? "Bienvenue dans votre espace sécurisé. Vous pouvez maintenant accéder à vos données." 
            : "Veuillez vous identifier pour accéder aux fonctionnalités réservées aux membres."}
        </p>
      </article>

      <footer>
        <button 
          onClick={basculerStatut}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: estAuthentifie ? '#f44336' : '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          {estAuthentifie ? 'Se déconnecter' : 'Se connecter'}
        </button>
      </footer>
    </section>
  );
};

export default GestionnaireSession;
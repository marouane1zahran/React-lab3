import React from 'react';
import PlanficateurActivites from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';

const EcranBienvenue = () => {
  const dateAujourdhui = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <section className="accueil-container" style={{ padding: '40px', textAlign: 'center' }}>
      <header className="bienvenue-header">
        <h1 style={{ color: '#2c3e50', fontSize: '2.5rem' }}>
          Tableau de Bord Principal
        </h1>
        <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>
          Nous sommes le {dateAujourdhui}
        </p>
      </header>

      <hr style={{ width: '50%', margin: '20px auto', border: '0.5px solid #eee' }} />

      <article className="contenu-presentation">
        <p>
          Bienvenue sur votre interface de gestion. 
          Sélectionnez une option dans le menu pour commencer.
        </p>
      </article>

      <Logo />
      <LecteurAudio />
      
      <section style={{ marginTop: '40px' }}>
            <PlanficateurActivites/>
        </section>

    </section>
        


  );
};

export default EcranBienvenue;
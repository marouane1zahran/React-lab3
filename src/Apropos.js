import React from 'react';

const PresentationPlateforme = () => {
  const infosProjet = {
    version: "1.0.4",
    auteur: "Développeur Full-Stack",
    mission: "Faciliter la gestion de données interactives via React."
  };

  return (
    <article style={{ padding: '30px', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
      <header style={{ borderBottom: '2px solid #f1f1f1', marginBottom: '20px' }}>
        <h1 style={{ color: '#2c3e50' }}>À propos du Projet</h1>
      </header>

      <section className="description-detaillee">
        <p>
          Cette application a été conçue pour démontrer les capacités de 
          <strong> React.js</strong> dans un environnement professionnel. 
          Elle intègre des composants modulaires et une gestion d'état optimisée.
        </p>

        <ul style={{ background: '#f9f9f9', padding: '20px', borderRadius: '5px', listStyle: 'none' }}>
          <li> <strong>Mission :</strong> {infosProjet.mission}</li>
          <li> <strong>Version :</strong> {infosProjet.version}</li>
          <li> <strong>Statut :</strong> En développement actif</li>
        </ul>
      </section>

      <footer style={{ marginTop: '30px', fontSize: '0.85em', color: '#95a5a6' }}>
        <p>© 2026 - Système d'Information Réparti - FST Marrakech</p>
      </footer>
    </article>
  );
};

export default PresentationPlateforme;
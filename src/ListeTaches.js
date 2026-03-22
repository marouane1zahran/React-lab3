import React from 'react';

const PlanificateurActivites = () => {
  const fluxDeTravail = [
    { id: 'task-101', libelle: "Maîtriser les Hooks React", priorite: "Haute" },
    { id: 'task-102', libelle: "Architecture des composants", priorite: "Moyenne" },
    { id: 'task-103', libelle: "Déploiement et Tests unitaires", priorite: "Basse" }
  ];

  return (
    <section style={{ 
      padding: '20px', 
      backgroundColor: '#fdfdfd', 
      borderRadius: '8px', 
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)' 
    }}>
      <header style={{ marginBottom: '15px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>
        <h3 style={{ margin: 0, color: '#2c3e50' }}>Flux de Travail du Projet</h3>
      </header>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {fluxDeTravail.map((item) => (
          <li 
            key={item.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              padding: '12px',
              marginBottom: '8px',
              backgroundColor: 'white',
              border: '1px solid #eee',
              borderRadius: '6px'
            }}
          >
            <span>{item.libelle}</span>
            <span style={{ 
              fontSize: '0.75rem', 
              padding: '4px 8px', 
              borderRadius: '12px',
              backgroundColor: item.priorite === "Haute" ? '#fee2e2' : '#f3f4f6',
              color: item.priorite === "Haute" ? '#991b1b' : '#374151'
            }}>
              {item.priorite}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PlanificateurActivites;
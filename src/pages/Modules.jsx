export default function Modules() {
  const modules = [
    { titre: "Mathématiques", description: "Analyse et algèbre" },
    { titre: "Physique", description: "Mécanique et électricité" },
    { titre: "Informatique", description: "JavaScript, React, Python" },
  ];

  return (
    <div className="section">
      <div className="title">📙 Liste des Modules</div>
      <div className="cards">
        {modules.map((m, i) => (
          <div className="card" key={i}>
            <h3>{m.titre}</h3>
            <p>{m.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

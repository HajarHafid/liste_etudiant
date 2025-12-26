export default function Enseignants() {
  const enseignants = [
    { name: "Mr. Dupont", matiere: "Mathématiques" },
    { name: "Mrs. Martin", matiere: "Physique" },
    { name: "Mr. Ali", matiere: "Programmation" },
  ];

  return (
    <div className="section">
      <div className="title">📗 Liste des Enseignants</div>
      <div className="cards">
        {enseignants.map((e, i) => (
          <div className="card" key={i}>
            <h3>{e.name}</h3>
            <p>{e.matiere}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

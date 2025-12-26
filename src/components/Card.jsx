export default function Card({ etudiant }) {
  return (
    <div className="card">
      <img src={etudiant.image} alt={etudiant.name} />
      <h3>{etudiant.name}</h3>
      <p>{etudiant.level}</p>
    </div>
  );
}

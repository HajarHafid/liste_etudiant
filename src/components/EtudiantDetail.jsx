import { useParams, Link } from "react-router-dom";

export default function EtudiantDetail() {
  const { id } = useParams();

  const etudiants = [
    { id: 1, name: "Sara Benali", age: 21, email: "sara.benali@example.com", level: "DEV1", image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 2, name: "Youssef Karim", age: 22, email: "youssef.karim@example.com", level: "DEV2", image: "https://randomuser.me/api/portraits/men/45.jpg" },
    { id: 3, name: "Fatima Zahra", age: 20, email: "fatima.zahra@example.com", level: "DEV1", image: "https://randomuser.me/api/portraits/women/46.jpg" },
    { id: 4, name: "Amine El Idrissi", age: 23, email: "amine.elidrissi@example.com", level: "DEV3", image: "https://randomuser.me/api/portraits/men/47.jpg" },
  ];

  const etudiant = etudiants.find(e => e.id === parseInt(id));

  if (!etudiant) return <p>Étudiant introuvable</p>;

  return (
    <div className="section">
      <div className="title">📘 Détails de l’étudiant</div>
      <div className="detail-card">
        <img src={etudiant.image} alt={etudiant.name} />
        <h3>{etudiant.name}</h3>
        <p><strong>Âge :</strong> {etudiant.age} ans</p>
        <p><strong>Email :</strong> {etudiant.email}</p>
        <p><strong>Groupe :</strong> {etudiant.level}</p>
        <Link className="btn" to="/">⬅ Retour à la liste</Link>
      </div>
    </div>
  );
}

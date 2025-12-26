import { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";

export default function Etudiants() {
  const [search, setSearch] = useState("");

  const etudiants = [
    { id: 1, name: "Sara Benali", level: "DEV1", image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 2, name: "Youssef Karim", level: "DEV2", image: "https://randomuser.me/api/portraits/men/45.jpg" },
    { id: 3, name: "Fatima Zahra", level: "DEV1", image: "https://randomuser.me/api/portraits/women/46.jpg" },
    { id: 4, name: "Amine El Idrissi", level: "DEV3", image: "https://randomuser.me/api/portraits/men/47.jpg" },
  ];

  const filtered = etudiants.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="section">
      <div className="title">🎓 Liste des étudiants</div>

      <input
        className="search"
        type="text"
        placeholder="🔍 Rechercher un étudiant..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cards">
        {filtered.map((etudiant) => (
          <Link key={etudiant.id} to={`/etudiant/${etudiant.id}`}>
            <Card etudiant={etudiant} />
          </Link>
        ))}
      </div>
    </div>
  );
}

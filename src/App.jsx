import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Etudiants from "./pages/Etudiants.jsx";
import Enseignants from "./pages/Enseignants.jsx";
import Modules from "./pages/Modules.jsx";
import EtudiantDetail from "./components/EtudiantDetail.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <header className="header">
          <h1>📘 Gestion de la Classe</h1>
          <nav>
            <Link to="/">Étudiants</Link>
            <Link to="/enseignants">Enseignants</Link>
            <Link to="/modules">Modules</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Etudiants />} />
          <Route path="/etudiant/:id" element={<EtudiantDetail />} />
          <Route path="/enseignants" element={<Enseignants />} />
          <Route path="/modules" element={<Modules />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

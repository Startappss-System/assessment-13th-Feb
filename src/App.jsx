import { Routes, Route, Link } from "react-router-dom";
import Books from "./pages/Books";
import Spells from "./pages/Spells";
import Characters from "./pages/Characters";
import Houses from "./pages/Houses";
import "./App.css";

export default function App() {
  return (
    <div>
      <nav>
        <Link to="/">Books</Link>
        <Link to="/spells">Spells</Link>
        <Link to="/characters">Characters</Link>
        <Link to="/houses">Houses</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Books />} />
        <Route path="/spells" element={<Spells />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/houses" element={<Houses />} />
      </Routes>
    </div>
  );
}

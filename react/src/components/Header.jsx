import { useContext } from "react";
import NavLink from "./NavLink";
import { JwtContext } from "../contexts/JwtContext";

const Header = () => {
  const { jwt, setJwt } = useContext(JwtContext);

  return (
    <header style={{ backgroundColor: "#f0f0f0", padding: "15px" }}>
      <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <NavLink path="/">Accueil</NavLink>
        {jwt ? (
          <>
            <NavLink path="/tasks">Voir les tâches en cours</NavLink>
            <NavLink path="/nouvelle-task">Nouvelle tâche</NavLink>
            <button
              onClick={() => setJwt(null)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Déconnexion
            </button>
          </>
        ) : (
          <NavLink path="/register">S'inscrire</NavLink>
        )}
      </nav>
    </header>
  );
};

export default Header;


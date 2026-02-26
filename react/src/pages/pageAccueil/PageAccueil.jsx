import { useContext, useState } from "react";
import Header from "../../components/Header";
import { JwtContext } from "../../contexts/JwtContext";
import { useNavigate } from "react-router";

const PageAccueil = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { setJwt, jwt } = useContext(JwtContext);
  const navigate = useNavigate();

  const handleChangeEmail = (event) => {
    setEmail(event.target.value);
  };

  const handleChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    setError(null);

    if (password === "") {
      setError("Merci de saisir votre mot de passe");
      return;
    } else if (password.length < 6) {
      setError("Pas assez de caractères à votre MDP !");
      return;
    }

    setLoading(true);

    try {
      console.log("Envoi de la requête de connexion...", { email });
      const request = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      console.log("Statut de la réponse:", request.status);

      // Vérifier le statut HTTP d'abord
      if (!request.ok) {
        if (request.status === 401) {
          setError("Il y a un problème avec votre email / votre mot de passe :(");
          return;
        } else {
          const errorText = await request.text();
          console.error("Erreur HTTP:", request.status, errorText);
          setError(`Erreur serveur (${request.status})`);
          return;
        }
      }

      const response = await request.json();
      console.log("Réponse du serveur:", response);

      if (response.token) {
        console.log("Token reçu, connexion réussie");
        setJwt(response.token);
        navigate("/tasks");
      } else {
        console.error("Pas de token dans la réponse");
        setError("Une erreur est survenue lors de la connexion");
      }
    } catch (error) {
      console.error("Erreur lors de la connexion:", error);
      setError("Erreur lors de la connexion au serveur: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Si l'utilisateur est déjà connecté, rediriger vers les tâches
  if (jwt) {
    navigate("/tasks");
    return null;
  }

  return (
    <>
      <Header />
      <main>
        <form onSubmit={handleLogin}>
          <h1>Se connecter</h1>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={handleChangeEmail}
              placeholder="admin@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              name="password"
              id="password"
              onChange={handleChangePassword}
              value={password}
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>
          
          <button type="submit" disabled={loading} className="primary-btn">
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>

          {error && <div className="error-message">{error}</div>}
        </form>

        <div className="form-footer">
          <p>Pas encore de compte ?</p>
          <button
            onClick={() => navigate("/register")}
            className="secondary-btn"
          >
            S'inscrire
          </button>
        </div>
      </main>
    </>
  );
};

export default PageAccueil;


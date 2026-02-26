import { useContext, useState } from "react";
import Header from "../../components/Header";
import { JwtContext } from "../../contexts/JwtContext";
import { useNavigate } from "react-router";

const PageRegister = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  useContext(JwtContext);
  const navigate = useNavigate();

  const handleChangeEmail = (event) => {
    setEmail(event.target.value);
  };

  const handleChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleChangeConfirmPassword = (event) => {
    setConfirmPassword(event.target.value);
  };

  const handleChangeFirstname = (event) => {
    setFirstname(event.target.value);
  };

  const handleChangeLastname = (event) => {
    setLastname(event.target.value);
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    setError(null);
    setSuccess(null);

    // Validations
    if (!email) {
      setError("L'email est obligatoire");
      return;
    } else if (!password) {
      setError("Le mot de passe est obligatoire");
      return;
    } else if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    } else if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    setLoading(true);

    try {
      const requestBody = {
        email: email,
        password: password,
      };
      
      if (firstname.trim()) {
        requestBody.firstname = firstname;
      }
      
      if (lastname.trim()) {
        requestBody.lastname = lastname;
      }

      console.log("Envoi du formulaire d'inscription:", requestBody);

      const request = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      console.log("Statut réponse:", request.status);

      const response = await request.json();
      
      console.log("Réponse serveur:", response);

      if (response.success) {
        setSuccess(
          "Inscription réussie ! Redirection vers la connexion..."
        );
        // Attendre 2 secondes puis rediriger
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else {
        setError(response.message || "Une erreur est survenue");
      }
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error);
      setError("Erreur lors de la connexion au serveur: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main>
        <form onSubmit={handleRegister}>
          <h1>S'inscrire</h1>
          
          <div className="form-group">
            <label htmlFor="firstname">Prénom (optionnel)</label>
            <input
              type="text"
              name="firstname"
              id="firstname"
              value={firstname}
              onChange={handleChangeFirstname}
              placeholder="Jean"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="lastname">Nom (optionnel)</label>
            <input
              type="text"
              name="lastname"
              id="lastname"
              value={lastname}
              onChange={handleChangeLastname}
              placeholder="Dupont"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={handleChangeEmail}
              placeholder="jean@example.com"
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
              placeholder="Min. 6 caractères"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmez le mot de passe</label>
            <input
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              onChange={handleChangeConfirmPassword}
              value={confirmPassword}
              placeholder="Retapez votre mot de passe"
              required
            />
          </div>
          
          <button type="submit" disabled={loading} className="primary-btn">
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </button>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
        </form>

        <div className="form-footer">
          <p>Vous avez déjà un compte ?</p>
          <button
            onClick={() => navigate("/")}
            className="secondary-btn"
          >
            Se connecter
          </button>
        </div>
      </main>
    </>
  );
};

export default PageRegister;


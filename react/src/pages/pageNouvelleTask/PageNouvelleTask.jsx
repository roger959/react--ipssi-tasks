import { useContext, useState } from "react";
import Header from "../../components/Header";
import { JwtContext } from "../../contexts/JwtContext";
import { useNavigate } from "react-router";

const PageNouvelleTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { jwt } = useContext(JwtContext);
  const navigate = useNavigate();

  const handleChangeTitle = (event) => {
    setTitle(event.target.value);
  };

  const handleChangeDescription = (event) => {
    setDescription(event.target.value);
  };

  const handleChangeStatus = (event) => {
    setStatus(event.target.value);
  };

  const handleChangeDueDate = (event) => {
    setDueDate(event.target.value);
  };

  const handleCreateTask = async (event) => {
    event.preventDefault();

    setError(null);

    // Validations
    if (!title.trim()) {
      setError("Le titre est obligatoire");
      return;
    }

    setLoading(true);

    try {
      const body = {
        title: title,
        status: status,
      };

      if (description) {
        body.description = description;
      }

      if (dueDate) {
        body.dueDate = dueDate;
      }

      const request = await fetch("http://localhost:8000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify(body),
      });

      const response = await request.json();

      if (response.success) {
        // Redirection vers la page tasks
        navigate("/tasks");
      } else {
        setError(response.message || "Une erreur est survenue");
      }
    } catch (error) {
      console.log(error);
      setError("Erreur lors de la connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main>
        <form onSubmit={handleCreateTask}>
          <h1>Créer une nouvelle tâche</h1>

          <div className="form-group">
            <label htmlFor="title">Titre *</label>
            <input
              type="text"
              name="title"
              id="title"
              value={title}
              onChange={handleChangeTitle}
              required
              placeholder="Entrez le titre de la tâche"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              name="description"
              id="description"
              value={description}
              onChange={handleChangeDescription}
              rows="5"
              placeholder="Décrivez la tâche en détail"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Statut</label>
            <select
              name="status"
              id="status"
              value={status}
              onChange={handleChangeStatus}
            >
              <option value="pending">En attente</option>
              <option value="in_progress">En cours</option>
              <option value="completed">Complétée</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Date limite</label>
            <input
              type="date"
              name="dueDate"
              id="dueDate"
              value={dueDate}
              onChange={handleChangeDueDate}
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              disabled={loading}
              className="primary-btn"
            >
              {loading ? "Création en cours..." : "Créer la tâche"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/tasks")}
              className="secondary-btn"
            >
              Annuler
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}
        </form>
      </main>
    </>
  );
};

export default PageNouvelleTask;


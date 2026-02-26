import { useContext, useEffect, useState } from "react";
import Header from "../../components/Header";
import { JwtContext } from "../../contexts/JwtContext";
import { useNavigate } from "react-router";

const PageTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  const { jwt } = useContext(JwtContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, [filter, jwt]);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      let url = "http://localhost:8000/api/tasks";
      if (filter !== "all") {
        url += `?status=${filter}`;
      }

      const request = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
      });

      const response = await request.json();

      if (response.success) {
        setTasks(response.data || []);
      } else {
        setError(response.message || "Erreur lors du chargement des tâches");
      }
    } catch (error) {
      console.log(error);
      setError("Erreur lors de la connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
      return;
    }

    try {
      const request = await fetch(`http://localhost:8000/api/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (request.ok) {
        setTasks(tasks.filter((task) => task.id !== id));
      }
    } catch (error) {
      console.log(error);
      setError("Erreur lors de la suppression");
    }
  };

  const getStatusDisplay = (status) => {
    const statuses = {
      pending: "En attente",
      in_progress: "En cours",
      completed: "Complétée",
    };
    return statuses[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "#ffc107",
      in_progress: "#17a2b8",
      completed: "#28a745",
    };
    return colors[status] || "#6c757d";
  };

  return (
    <>
      <Header />
      <main>
        <div className="tasks-header">
          <h1>Mes Tâches</h1>
        </div>

        <div className="filter-section">
          <label htmlFor="filter">Filtre :</label>
          <select
            id="filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">Toutes</option>
            <option value="pending">En attente</option>
            <option value="in_progress">En cours</option>
            <option value="completed">Complétées</option>
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-state">
            <p>Chargement des tâches...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>Aucune tâche trouvée</p>
          </div>
        ) : (
          <div className="tasks-list">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <div className="task-body">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && (
                      <p className="task-description">{task.description}</p>
                    )}
                    <div className="task-meta">
                      <span>
                        Statut:{" "}
                        <span className={`status-badge status-${task.status}`}>
                          {getStatusDisplay(task.status)}
                        </span>
                      </span>
                      {task.dueDate && <span>📅 {task.dueDate}</span>}
                      {task.createdAt && (
                        <span>
                          🗓 {new Date(task.createdAt).toLocaleDateString("fr-FR")}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="danger-btn"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
};

export default PageTasks;


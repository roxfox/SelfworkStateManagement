
import { useState } from "react";

function LoadingData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setVisible(true);

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.error("Errore nel recupero degli utenti:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Lista utenti</h2>

      <button onClick={fetchUsers}>
        Carica utenti
      </button>

      {loading && <p>Caricamento...</p>}

      {visible && !loading && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LoadingData;

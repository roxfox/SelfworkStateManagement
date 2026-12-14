
import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <h2>Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          Invia
        </button>

      </form>

      {submitted && (
        <div>
          <h3>Dati inseriti</h3>
          <p>Nome: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
}

export default Form;

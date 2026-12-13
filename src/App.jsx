
/*Un componente Counter che faccia visualizzare un contatore e 
dei bottoni che permettano di incrementare o decrementare il valore
Un componente Form che mostri un form con 2 campi di input
 (uno per il nome ed una per la mail). Al submit del form deve apparire una card che mostri il contenuto dei due campi input. Attenzione! Per far ciò sarà necessario lavorare sull’OnSubmit da passare al tag form (proprio come con OnChange o OnClick), catturando l’evento submit sarà necessario aggiungere il metodo preventDefault per impedire che si ricarichi la pagina => e.preventDefault()
*/



import { useState } from "react";

function App() {

  // COUNTER
  const [count, setCount] = useState(0);

  // FORM
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>

      <h1>REACT STATE</h1>

      <h2>Counter</h2>

      <h3>{count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Incrementa
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrementa
      </button>

      <hr />

      {/* FORM */}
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

      {/* CARD */}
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

export default App;

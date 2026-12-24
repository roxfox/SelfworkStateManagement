
/*Un componente Counter che faccia visualizzare un contatore e 
dei bottoni che permettano di incrementare o decrementare il valore
Un componente Form che mostri un form con 2 campi di input
 (uno per il nome ed una per la mail). Al submit del form deve apparire una card che mostri il contenuto dei due campi input.
  Attenzione! Per far ciò sarà necessario lavorare sull’OnSubmit da passare al tag form (proprio come con OnChange o OnClick), 
  catturando l’evento submit sarà necessario aggiungere il metodo preventDefault per 
  impedire che si ricarichi la pagina => e.preventDefault()
*/
/* Aggiornare il progetto React con nuove features:
Aggiungere un componente chiamato LoadingData.
 Questo componente dovrà contenere un bottone il quale, 
 al click, farà apparire una lista di utenti presi dall’API jsonplaceholder (visualizzare il nome e la mail dello user)>*/

/*Aggiornare il progetto React con nuove features:
Utilizzare React Router ed i suoi componenti per creare delle rotte e rendere il nostro progetto una vera Single Page Application
Realizzare una rotta che ci porti alla pagina Posts in cui, tramite chiamate API, mostreremo tutti i post presenti nella API di json placeholder
Realizzare una rotta che ci permetta di raggiungere la pagina Detail in cui saranno presenti i dettagli del singolo post*/

import Counter from "./components/Counter";
import List from "./components/List";
import Form from "./components/Form";
import LoadingData from "./components/LoadingData";
// gestione rotte:
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Detail from "./pages/Detail";
import Posts from "./pages/Posts";

function Home() {
  return (
    <div>
      <h1>React compound components</h1>

      <h2>Counter</h2>
      <Counter />

      <hr />

      <h2>List</h2>

      <List>
        <List.Item>Primo elemento</List.Item>
        <List.Item>Secondo elemento</List.Item>
        <List.Item>Terzo elemento</List.Item>
      </List>

      <hr />

      <h2>Form</h2>

      <Form>
        {({ name, setName, email, setEmail, submitted }) => (
          <>
            <Form.Input
              type="text"
              placeholder="Inserisci il nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Form.Input
              type="email"
              placeholder="Inserisci la mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Form.Button>Invia</Form.Button>

            <Form.Card
              name={name}
              email={email}
              submitted={submitted}
            />
          </>
        )}
      </Form>

      <hr />
      
      <h2>Loading Data</h2>
      <LoadingData />

    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<Detail />} />
      </Routes>
    </>
  );
}

export default App;

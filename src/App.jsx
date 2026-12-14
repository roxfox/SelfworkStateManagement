
/*Un componente Counter che faccia visualizzare un contatore e 
dei bottoni che permettano di incrementare o decrementare il valore
Un componente Form che mostri un form con 2 campi di input
 (uno per il nome ed una per la mail). Al submit del form deve apparire una card che mostri il contenuto dei due campi input. Attenzione! Per far ciò sarà necessario lavorare sull’OnSubmit da passare al tag form (proprio come con OnChange o OnClick), catturando l’evento submit sarà necessario aggiungere il metodo preventDefault per impedire che si ricarichi la pagina => e.preventDefault()
*/

import Counter from "./components/Counter";
import Form from "./components/Form";

function App() {
  return (
    <div>
      <h1>REACT STATE</h1>

      <Counter />

      <hr />

      <Form />
    </div>
  );
}

export default App;
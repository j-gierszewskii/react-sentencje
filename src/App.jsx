import ListaSentencji from "./ListaSentencji";
import { sentencje } from './sentencje.js';
import Formularz from "./Formularz.jsx";

function App() {
  return (
    <main>
      <h1>Sentencje</h1>
      <ListaSentencji lista = {sentencje} />
      <Formularz />
    </main>
  );
}

export default App;
import { useState } from "react";
import {
  adicionarParticipante,
  excluirParticipante,
} from "../js/funcoes.js";

import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [participantes, setParticipantes] = useState([]);

  function adicionar() {
    const novaLista = adicionarParticipante(participantes, nome);

    setParticipantes(novaLista);
    setNome("");
  }

  function excluir(indice) {
    const novaLista = excluirParticipante(participantes, indice);

    setParticipantes(novaLista);
  }

  return (
    <div>
      <h1>Lista de Participantes</h1>

      <input
        type="text"
        placeholder="Digite o nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <button onClick={adicionar}>Adicionar</button>

      <h2>Participantes</h2>

      {participantes.length === 0 ? (
        <p>Nenhum participante cadastrado.</p>
      ) : (
        <ul>
          {participantes.map((participante, index) => (
            <li key={index}>
              {participante}

              <button onClick={() => excluir(index)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>Total de participantes: {participantes.length}</p>
    </div>
  );
}

export default App;


export function adicionarParticipante(lista, nome) {
  if (nome.trim() === "") {
    return lista;
  }

  return [...lista, nome.trim()];
}

export function excluirParticipante(lista, indice) {
  return lista.filter((_, index) => index !== indice);
}


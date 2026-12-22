/**
 * Converte um campo em inteiro positivo seguro ou informa um erro de validação.
 * @param {string} valor - Texto informado no formulário.
 * @param {string} campo - Nome do campo exibido no erro.
 * @returns {number} ID numérico validado.
 */
function converterIdPositivo(valor, campo) {
  const texto = String(valor ?? '').trim();
  if (!/^[1-9]\d*$/.test(texto)) {
    throw new Error(`${campo} deve ser um inteiro positivo.`);
  }

  const id = Number(texto);
  if (!Number.isSafeInteger(id)) {
    throw new Error(`${campo} está fora do intervalo permitido.`);
  }
  return id;
}

/**
 * Normaliza e valida os campos de criação de playlist.
 * @param {{livroId: string, usuarioId: string}} campos - Dados do formulário.
 * @returns {{livroId: number, usuarioId: number}} Dados prontos para a lista.
 */
export function prepararPlaylist({ livroId, usuarioId } = {}) {
  return {
    livroId: converterIdPositivo(livroId, 'ID do livro'),
    usuarioId: converterIdPositivo(usuarioId, 'ID do usuário'),
  };
}

/**
 * Formata uma data ISO da API para exibição em português brasileiro.
 * @param {string} data - Data ISO recebida da API.
 * @returns {string} Data e hora localizadas.
 */
export function formatarData(data) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(data));
}

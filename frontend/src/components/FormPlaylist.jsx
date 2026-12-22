import { useState } from 'react';

/**
 * Formulário controlado para criar uma playlist.
 * @param {{onCadastrar: (campos: {livroId: string, usuarioId: string}) => boolean}} props - Ação do formulário.
 */
export default function FormPlaylist({ onCadastrar }) {
  const [livroId, setLivroId] = useState('');
  const [usuarioId, setUsuarioId] = useState('');

  /**
   * Envia os valores controlados ao componente pai sem recarregar a página.
   * @param {SubmitEvent} evento - Evento de envio do formulário.
   */
  function handleSubmit(evento) {
    evento.preventDefault();
    if (onCadastrar({ livroId, usuarioId })) {
      setLivroId('');
      setUsuarioId('');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="playlist-livro-id" className="form-label">ID do livro</label>
        <input
          id="playlist-livro-id"
          type="text"
          inputMode="numeric"
          pattern="[1-9][0-9]*"
          className="form-control"
          value={livroId}
          onChange={(evento) => setLivroId(evento.target.value)}
          aria-describedby="playlist-livro-ajuda"
          required
        />
        <div id="playlist-livro-ajuda" className="form-text">
          Informe o ID de um livro cadastrado.
        </div>
      </div>
      <div className="mb-3">
        <label htmlFor="playlist-usuario-id" className="form-label">ID do usuário</label>
        <input
          id="playlist-usuario-id"
          type="text"
          inputMode="numeric"
          pattern="[1-9][0-9]*"
          className="form-control"
          value={usuarioId}
          onChange={(evento) => setUsuarioId(evento.target.value)}
          aria-describedby="playlist-usuario-ajuda"
          required
        />
        <div id="playlist-usuario-ajuda" className="form-text">
          Use um número inteiro maior que zero. Ainda não há cadastro de usuários nesta tela.
        </div>
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar playlist</button>
    </form>
  );
}

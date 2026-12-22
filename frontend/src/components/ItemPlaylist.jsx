import { formatarData } from '../services/playlistRegras.js';

/**
 * Renderiza uma linha e delega a remoção ao componente pai.
 * @param {{playlist: object, onRemover: (playlist: object) => void}} props - Dados e ação da linha.
 */
export default function ItemPlaylist({ playlist, onRemover }) {
  return (
    <tr>
      <td>{playlist.id}</td>
      <td>{playlist.livroId}</td>
      <td>{playlist.usuarioId}</td>
      <td>{formatarData(playlist.dataCriacao)}</td>
      <td>{formatarData(playlist.dataEdicao)}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          aria-label={`Remover playlist do livro ${playlist.livroId} para o usuário ${playlist.usuarioId}`}
          onClick={() => onRemover(playlist)}
        >
          Remover
          <span className="visually-hidden">
            {' '}playlist do livro {playlist.livroId}, usuário {playlist.usuarioId}
          </span>
        </button>
      </td>
    </tr>
  );
}

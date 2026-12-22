import ItemPlaylist from './ItemPlaylist.jsx';

/**
 * Exibe a lista ou uma orientação para o estado vazio.
 * @param {{playlists: object[], onRemover: (playlist: object) => void}} props - Lista e ação de remoção.
 */
export default function ListaPlaylists({ playlists, onRemover }) {
  if (playlists.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhuma playlist ainda. Cadastre a primeira no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Playlists cadastradas</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Livro</th>
            <th scope="col">Usuário</th>
            <th scope="col">Criada em</th>
            <th scope="col">Editada em</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {playlists.map((playlist) => (
            <ItemPlaylist
              key={playlist.id}
              playlist={playlist}
              onRemover={onRemover}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

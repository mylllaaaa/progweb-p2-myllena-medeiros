import { useEffect, useRef, useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormPlaylist from './components/FormPlaylist.jsx';
import ListaPlaylists from './components/ListaPlaylists.jsx';
import { playlistsIniciais } from './data/playlists.js';
import { prepararPlaylist } from './services/playlistRegras.js';

/**
 * Renderiza o painel de playlists e mantém a lista no estado do componente.
 */
export default function App() {
  const [playlists, setPlaylists] = useState(playlistsIniciais);
  const [aviso, setAviso] = useState(null);
  const tituloListaRef = useRef(null);
  const focarListaAposRemocaoRef = useRef(false);

  useEffect(() => {
    if (!focarListaAposRemocaoRef.current) return;
    tituloListaRef.current?.focus();
    focarListaAposRemocaoRef.current = false;
  }, [playlists]);

  /**
   * Valida os campos e acrescenta uma playlist sem alterar o array atual.
   * @param {{livroId: string, usuarioId: string}} campos - Valores do formulário.
   * @returns {boolean} Se o cadastro foi concluído.
   */
  function cadastrar(campos) {
    try {
      const dados = prepararPlaylist(campos);
      const agora = new Date().toISOString();
      const id = Math.max(0, ...playlists.map((playlist) => playlist.id)) + 1;
      setPlaylists([
        ...playlists,
        { id, ...dados, dataCriacao: agora, dataEdicao: agora },
      ]);
      setAviso({ tipo: 'sucesso', texto: 'Playlist cadastrada.' });
      return true;
    } catch (erro) {
      if (!(erro instanceof Error)) throw erro;
      setAviso({ tipo: 'erro', texto: erro.message });
      return false;
    }
  }

  /**
   * Confirma e remove a playlist selecionada usando um novo array.
   * @param {{id: number, livroId: number, usuarioId: number}} playlist - Item removido.
   */
  function remover(playlist) {
    const confirmar = window.confirm(
      `Remover a playlist do livro #${playlist.livroId} para o usuário #${playlist.usuarioId}? Esta ação não pode ser desfeita.`,
    );
    if (!confirmar) return;

    focarListaAposRemocaoRef.current = true;
    setPlaylists(playlists.filter((item) => item.id !== playlist.id));
    setAviso({ tipo: 'sucesso', texto: 'Playlist removida.' });
  }

  return (
    <>
      <Cabecalho
        titulo="Minha biblioteca · Playlists"
        subtitulo="Organize playlists de livros"
      />
      <main className="container pb-5">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Nova playlist</h2>
              </div>
              <div className="card-body">
                <FormPlaylist onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2
                  id="titulo-lista"
                  className="h5 mb-0"
                  tabIndex="-1"
                  ref={tituloListaRef}
                >
                  Playlists ({playlists.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaPlaylists playlists={playlists} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

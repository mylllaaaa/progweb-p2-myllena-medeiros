/**
 * Apresenta o título e o contexto da tela.
 * @param {{titulo: string, subtitulo: string}} props - Textos do cabeçalho.
 */
export default function Cabecalho({ titulo, subtitulo }) {
  return (
    <header className="bg-primary text-white py-3 mb-4">
      <div className="container">
        <h1 className="h3 mb-0">{titulo}</h1>
        <p className="mb-0 small">{subtitulo}</p>
      </div>
    </header>
  );
}

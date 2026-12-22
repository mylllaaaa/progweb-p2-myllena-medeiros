const CLASSE = { sucesso: 'alert-success', erro: 'alert-danger' };
const PREFIXO = { sucesso: 'Pronto: ', erro: 'Erro: ' };

/**
 * Exibe feedback de cadastro e remoção de forma anunciável por tecnologia assistiva.
 * @param {{aviso: {tipo: 'sucesso'|'erro', texto: string}|null}} props - Estado atual do aviso.
 */
export default function Aviso({ aviso }) {
  return (
    <div
      aria-atomic="true"
      aria-live={aviso?.tipo === 'erro' ? 'assertive' : 'polite'}
      role={aviso?.tipo === 'erro' ? 'alert' : 'status'}
    >
      {aviso && (
        <div className={`alert ${CLASSE[aviso.tipo]}`}>
          {PREFIXO[aviso.tipo]}
          {aviso.texto}
        </div>
      )}
    </div>
  );
}

# Protótipo — Playlists

## Problemas da avaliação heurística que o Projeto 2 aborda

1. **Ações repetidas sem contexto (gravidade 2):** cada linha tinha botões
   “Editar” e “Remover” sem identificar o livro ou a playlist. Nesta tela, o
   botão de remoção recebe um nome acessível com o livro e o usuário.
2. **Confirmação sem identificação suficiente (gravidade 2):** a confirmação
   apresentava apenas um número e não avisava que a ação era irreversível.
   A remoção agora informa o livro, o usuário e que não pode ser desfeita.
3. **ID do usuário sem explicação (gravidade 1):** o campo não explicava o
   formato nem por que o número era necessário. O formulário informa que deve
   ser um inteiro maior que zero e que esta tela ainda não cadastra usuários.

## Wireframe em papel

- Arquivo solicitado: `docs/s7/wireframe.jpg`.
- Situação: **pendente** — adicionar uma foto real do wireframe desenhado em
  papel; este repositório não substitui a foto por uma imagem gerada.
- A tela deve mostrar o cabeçalho, o formulário de nova playlist, a tabela e
  os controles de ação. Cada componente deve aparecer como uma caixa nomeada.

## Protótipo navegável no Figma

- Link público: **pendente** — colar aqui a URL que abre sem pedir acesso.
- Tela inicial: formulário à esquerda e lista de playlists à direita.
- Fluxo principal: preencher os IDs do livro e do usuário → cadastrar →
  confirmar o aviso de sucesso e a nova linha → remover uma linha → confirmar
  a remoção identificada ou cancelar.
- Quatro estados a desenhar no protótipo:
  1. lista preenchida;
  2. lista vazia;
  3. formulário inválido, com erro visível e lista preservada;
  4. cadastro concluído, com aviso e nova linha.

## Teste com uma pessoa

- Pessoa e data: **pendente — registrar após realizar o teste**.
- Tarefa: cadastrar uma playlist usando apenas o teclado e depois removê-la.
- Observar: se o foco fica visível, se os rótulos e a ajuda são compreensíveis,
  se a pessoa identifica a linha na confirmação e se entende o resultado.
- Resultado e ajustes: **pendente — não preencher sem executar o teste**.

## Requisitos Funcionais

### RF1
- CRUD de Sonhos: O usuário pode criar um post sobre seu sonho, listar, visualizar, editar e excluir seus registros de sonhos.
- Implementação completa para o Sonho que inclui campos como: sonhoAbsurdo, categorias, impactoEmocional.

### RF2
- Apresentação de detalhes: Apresentação de todos os detalhes de um sonho selecionado.
- Uma tela de detalhes que exibe de forma clara e visual o Título, a Descrição, o sonhoAbsurdo, as Categorias e o Impacto Emocional.

### RF3
- Busca e filtros estruturados: Listagem com busca desses sonhos por texto e aplicação de filtros estruturados.
- Busca por texto: Filtragem em tempo real pelo Título ou Descrição.  

### RF4
- Ordenação e paginação: Ordenação da lista de sonhos por múltiplos critérios.
- Critério 1: Ordenação por data de registro (mais Recente/antigo). 
- Critério 2: Ordenação por qualidade ("Pesadelo" vs. "Bom Sonho"). 

### RF5
- Favoritos: O usuário pode marcar/desmarcar sonhos como favoritos.
- O sistema mostra uma visualização/filtro para mostrar apenas os sonhos salvos (favoritos).

### RF6
- Bônus: O usuário deve classificar o sonho como "Pesadelo" ou "Bom Sonho" (ação de avaliação). Essa classificação está integrada no Requisito funcional 4.

## Requisitos Não Funcionais

### RNF1
- Tecnologia: React e TypeScript, uso de Vite.
- React e TypeScript: Uso do bundler Vite para inicialização e desenvolvimento.

### RNF2
- Configuração de Tipagem Estrita: tsconfig.json deve configurar para tipagem estrita. 

### RNF3
- Componentização: Usar de componentes reutilizáveis.

### RNF4
- Estilização: Usar as Bibliotecas/frameworks de estilo (como bootstrap).

### RNF5
- Testes Unitários: Implementação de testes para o nosso projeto.
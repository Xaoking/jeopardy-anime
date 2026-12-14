# Jeopardy Anime — Guia de Continuação e Contexto Técnico para LLM/IA

## 1. Visão Geral do Projeto
O **Jeopardy Anime** é uma aplicação web interativa desenvolvida em React para gerenciar e jogar partidas de perguntas e respostas no formato do clássico programa de TV *Jeopardy!*, customizado para o universo de animes.
O aplicativo roda 100% no navegador (Client-Side), permitindo criar categorias dinâmicas, definir perguntas e respostas com upload de mídias (imagens, áudios e vídeos) e controlar pontuações de jogadores ao vivo.

- **Repositório GitHub:** `https://github.com/Xaoking/jeopardy-anime.git`
- **Deploy:** GitHub Pages (`npm run deploy` via `gh-pages`)
- **Base URL:** `/jeopardy-anime/` (configurado em `vite.config.js`)

---

## 2. Stack Tecnológica
- **Linguagem & Runtime:** JavaScript (ES Modules) no Node.js
- **Build Tool & Dev Server:** Vite 8 (Hot Module Replacement instantâneo)
- **Framework UI:** React 19 (`react`, `react-dom`)
- **Estilização:** CSS Vanilla (`App.css`) utilizando Variáveis CSS (`--bg`, `--border`, `--text`, etc.) e design moderno escuro/responsivo
- **Linter & Padrões:** ESLint 10 + Flat Config (`eslint.config.js`)
- **Deploy Tool:** `gh-pages`

---

## 3. Arquitetura de Componentes e Estrutura de Arquivos

```
jeopardy-anime/
├── dist/                  # Build de produção gerado pelo Vite
├── public/                # Assets estáticos servidos na raiz
├── src/
│   ├── assets/            # Imagens e logos (hero.png, vite.svg)
│   ├── components/
│   │   ├── SetupScreen.jsx   # Tela de criação/edição do tabuleiro e perguntas
│   │   ├── BoardScreen.jsx   # Tabuleiro principal de escolha dos blocos de pontos
│   │   ├── QAScreens.jsx     # Telas de Pergunta (QuestionScreen) e Resposta (AnswerScreen)
│   │   ├── MediaWidgets.jsx  # Componentes de Upload e Renderização de Mídias
│   │   └── Players.jsx       # Componente do painel de jogadores e placar
│   ├── App.css            # Estilos globais e componentes visuais
│   ├── App.jsx            # State machine central, roteamento interno de telas e ações
│   ├── initialState.js    # Fábrica do estado inicial e funções utilitárias de I/O
│   └── main.jsx           # Ponto de entrada React (DOM render)
├── index.html             # Shell HTML principal
├── package.json           # Dependências e scripts
└── vite.config.js         # Configurações do Vite (React plugin + base path)
```

---

## 4. Máquina de Estados e Fluxo de Telas (`App.jsx`)

O aplicativo utiliza um estado local `screen` para controlar a transição de visualizações:

1. **`setup` (`SetupScreen`)**:
   - Edição do título do jogo.
   - Gerenciamento de Categorias (nomes) e Linhas de Pontos.
   - Edição granular de cada célula: texto da pergunta, mídias anexadas, resposta e mídias de resposta.
   - Ações: Adicionar linha (`onAddRow`), remover última linha (`onRemoveRow`), iniciar jogo (`goToBoard`).

2. **`board` (`BoardScreen`)**:
   - Grid de 5 colunas com valores em destaque ($100, $200, $300, etc.).
   - Bloqueio/desativação automática de perguntas já respondidas (`done`).
   - Painel de jogadores inferior: adicionar, renomear, remover e visualizar placar em tempo real.
   - Ações: Clicar em célula -> navega para `question`. Botão de voltar ao Setup.

3. **`question` (`QuestionScreen`)**:
   - Exibição destacada do texto da pergunta e mídias associadas (imagens, reprodutores de áudio ou vídeo).
   - Botão para revelar a resposta (`goToAnswer`) ou voltar ao tabuleiro.

4. **`answer` (`AnswerScreen`)**:
   - Exibição da resposta correta e suas mídias.
   - Painel para atribuir os pontos da pergunta diretamente a um jogador selecionado (`awardPoints`).
   - Alternar status de concluído (`toggleDone`).
   - Retorno ao tabuleiro com o placar atualizado.

---

## 5. Esquema dos Dados (`initialState.js`)

### Estrutura do Estado Central (`state`):
```javascript
{
  title: "Jeopardy de Anime",
  categories: [
    {
      name: "Categoria 1",
      questions: [
        {
          points: 100,
          qText: "Texto da pergunta",
          qMedia: [ { type: "image"|"audio"|"video", data: "data:...base64", name: "arquivo.mp4" } ],
          aText: "Texto da resposta",
          aMedia: [ ... ]
        },
        ...
      ]
    },
    ... (5 categorias por padrão)
  ],
  done: [
    [false, false, false, false], // Matriz booleana por coluna e linha
    ...
  ]
}
```

### Estrutura de Jogadores (`players`):
```javascript
[
  { name: "Jogador 1", score: 300 },
  { name: "Jogador 2", score: -100 }
]
```

### Mídias Suportadas:
- O helper `readFileAsMedia(file)` converte arquivos locais para Data URLs (base64) no navegador.
- Suporta formatos de:
  - **Imagem:** PNG, JPG, WEBP, GIF.
  - **Áudio:** MP3, WAV, OGG.
  - **Vídeo:** MP4, WEBM.

---

## 6. Comandos para Desenvolvimento

```bash
# Instalar dependências
npm install

# Iniciar servidor local de desenvolvimento (HMR rápido)
npm run dev

# Gerar build otimizado para produção
npm run build

# Executar linting estático
npm run lint

# Fazer deploy automático no GitHub Pages
npm run deploy
```

---

## 7. Backlog e Sugestões de Próximas Funcionalidades para a Próxima IA
Ao assumir o projeto, a próxima LLM pode implementar prioritariamente:

1. **Persistência de Dados (Local Storage & Import/Export JSON):**
   - Permitir salvar múltiplos tabuleiros criados no `localStorage`.
   - Botões de "Exportar Tabuleiro (.json)" e "Importar Tabuleiro (.json)" para compartilhar partidas prontas entre amigos sem perder mídias.
2. **Sistema de Cronômetro / Timer:**
   - Adicionar timer regressivo configurável (ex: 30 segundos) na tela de Pergunta com sinal sonoro ao esgotar.
3. **Mecânica de "Daily Double" (Aposta Livre):**
   - Sortear secretamente uma célula do tabuleiro onde o jogador pode apostar quantos pontos quiser de seu saldo.
4. **Final Jeopardy:**
   - Uma rodada final com uma única categoria e aposta cega de todos os jogadores antes de revelar a pergunta.
5. **Efeitos Sonoros (SFX):**
   - Sons de abertura, acerto, erro e campainha de resposta.

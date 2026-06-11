import { PlayerBar } from './Players'

export function BoardScreen({ state, players, onSelectCell, onGoSetup, onAddPlayer, onRemovePlayer, onRenamePlayer }) {
  const numRows = state.categories[0].questions.length

  return (
    <div className="board-page">
      <div className="top-bar">
        <h2>{state.title}</h2>
        <button className="btn" onClick={onGoSetup}>⚙ Editar</button>
      </div>

      {/* Quadro responsivo — ocupa o espaço disponível sem scroll horizontal */}
      <div
        className="board-grid"
        style={{ gridTemplateColumns: `repeat(${state.categories.length}, 1fr)` }}
      >
        {state.categories.map((cat, ci) => (
          <div key={ci} className="board-header">{cat.name}</div>
        ))}

        {Array.from({ length: numRows }, (_, row) =>
          state.categories.map((cat, ci) => {
            const isDone = state.done[ci][row]
            const pts = cat.questions[row].points
            return (
              <div
                key={`${ci}-${row}`}
                className={`board-cell ${isDone ? 'done' : ''}`}
                onClick={() => !isDone && onSelectCell(ci, row)}
              >
                {isDone ? '' : pts}
              </div>
            )
          })
        )}
      </div>

      {/* Barra de jogadores abaixo do quadro */}
      <PlayerBar
        players={players}
        onAdd={onAddPlayer}
        onRemove={onRemovePlayer}
        onRename={onRenamePlayer}
      />
    </div>
  )
}
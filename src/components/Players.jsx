// Componente de gerenciamento de jogadores
// Usado no BoardScreen (lista de cards) e no AnswerScreen (dropdown para somar pontos)

export function PlayerBar({ players, onAdd, onRemove, onRename }) {
  function handleAdd() {
    const name = `Jogador ${players.length + 1}`
    onAdd(name)
  }

  return (
    <div className="player-bar">
      <div className="player-bar-header">
        <span className="section-title" style={{ margin: 0 }}>Jogadores</span>
        <button className="btn" onClick={handleAdd} style={{ fontSize: 12, padding: '4px 10px' }}>
          + Adicionar jogador
        </button>
      </div>

      <div className="player-list">
        {players.length === 0 && (
          <p style={{ fontSize: 13, color: 'var(--text2)', fontStyle: 'italic' }}>
            Nenhum jogador ainda. Adicione acima.
          </p>
        )}
        {players.map((p, i) => (
          <div key={i} className="player-card">
            <input
              className="player-name-input"
              value={p.name}
              onChange={e => onRename(i, e.target.value)}
              placeholder="Nome do jogador"
            />
            <div className="player-score">{p.score}</div>
            <div className="player-score-label">pts</div>
            <button
              onClick={() => onRemove(i)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text2)', fontSize: 16, padding: '0 4px',
                lineHeight: 1, alignSelf: 'flex-start',
              }}
              title="Remover jogador"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// Dropdown para selecionar um jogador e somar os pontos da questão atual
export function AwardPoints({ players, points, onAward }) {
  if (players.length === 0) return null

  return (
    <div className="award-points">
      <span className="section-title" style={{ margin: 0 }}>Atribuir pontos</span>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        {players.map((p, i) => (
          <button
            key={i}
            className="btn"
            onClick={() => onAward(i, points)}
            style={{ fontSize: 13, gap: 6 }}
          >
            + {points} → {p.name}
          </button>
        ))}
      </div>
    </div>
  )
}
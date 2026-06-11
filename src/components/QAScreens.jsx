import { MediaList } from './MediaWidgets'
import { AwardPoints } from './Players'

function QAContent({ text, media }) {
  const hasText = text && text.trim()
  const hasMedia = media && media.length > 0
  if (!hasText && !hasMedia) {
    return <p style={{ color: 'var(--text2)', fontStyle: 'italic' }}>Nenhum conteúdo cadastrado.</p>
  }
  return (
    <>
      {hasText && <div className="text-display">{text}</div>}
      {hasMedia && <MediaList mediaList={media} />}
    </>
  )
}

export function QuestionScreen({ state, currentCat, currentRow, onShowAnswer, onBack }) {
  const cat = state.categories[currentCat]
  const q = cat.questions[currentRow]

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="top-bar">
        <button className="btn" onClick={onBack}>← Voltar ao quadro</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <span className="badge">{cat.name}</span>
          <span className="pts-badge">{q.points} pts</span>
        </div>
        <button className="btn btn-success" onClick={onShowAnswer}>✓ Ver resposta</button>
      </div>
      <div className="qa-content">
        <div className="section-title">Pergunta</div>
        <QAContent text={q.qText} media={q.qMedia} />
      </div>
    </div>
  )
}

export function AnswerScreen({ state, currentCat, currentRow, players, onToggleDone, onAwardPoints, onBack }) {
  const cat = state.categories[currentCat]
  const q = cat.questions[currentRow]
  const isDone = state.done[currentCat][currentRow]

  return (
    <div style={{ padding: '1.5rem' }}>
      <div className="top-bar">
        <button className="btn" onClick={onBack}>← Voltar ao quadro</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <span className="badge">{cat.name}</span>
          <span className="pts-badge">{q.points} pts</span>
        </div>
        <button className="toggle-done-btn" onClick={onToggleDone}>
          {isDone ? '✕ Desmarcar como usada' : '✓ Marcar como usada'}
        </button>
      </div>

      <div className="qa-content">
        <div className="section-title">Resposta</div>
        <QAContent text={q.aText} media={q.aMedia} />

        {/* Atribuir pontos — só aparece se houver jogadores */}
        {players.length > 0 && (
          <div style={{ marginTop: '1.5rem' }}>
            <AwardPoints
              players={players}
              points={q.points}
              onAward={onAwardPoints}
            />
          </div>
        )}
      </div>
    </div>
  )
}
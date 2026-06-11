import { MediaList, MediaUpload } from './MediaWidgets'

export function SetupScreen({ state, setState, onStart, onAddRow, onRemoveRow }) {
  function setField(key, value) {
    setState(prev => ({ ...prev, [key]: value }))
  }

  function setCatName(ci, name) {
    setState(prev => {
      const categories = prev.categories.map((cat, i) =>
        i === ci ? { ...cat, name } : cat
      )
      return { ...prev, categories }
    })
  }

  // Atualiza pontuação de uma linha específica dentro de uma categoria específica
  function setRowPoints(ci, row, value) {
    setState(prev => {
      const categories = prev.categories.map((cat, i) => {
        if (i !== ci) return cat
        const questions = cat.questions.map((q, r) =>
          r === row ? { ...q, points: Number(value) || (row + 1) * 100 } : q
        )
        return { ...cat, questions }
      })
      return { ...prev, categories }
    })
  }

  function setQAText(ci, row, field, value) {
    setState(prev => {
      const categories = prev.categories.map((cat, i) => {
        if (i !== ci) return cat
        const questions = cat.questions.map((q, r) =>
          r === row ? { ...q, [field]: value } : q
        )
        return { ...cat, questions }
      })
      return { ...prev, categories }
    })
  }

  function addMedia(ci, row, field, media) {
    setState(prev => {
      const categories = prev.categories.map((cat, i) => {
        if (i !== ci) return cat
        const questions = cat.questions.map((q, r) => {
          if (r !== row) return q
          return { ...q, [field]: [...q[field], media] }
        })
        return { ...cat, questions }
      })
      return { ...prev, categories }
    })
  }

  function removeMedia(ci, row, field, mediaIndex) {
    setState(prev => {
      const categories = prev.categories.map((cat, i) => {
        if (i !== ci) return cat
        const questions = cat.questions.map((q, r) => {
          if (r !== row) return q
          return { ...q, [field]: q[field].filter((_, mi) => mi !== mediaIndex) }
        })
        return { ...cat, questions }
      })
      return { ...prev, categories }
    })
  }

  const numRows = state.categories[0].questions.length

  return (
    <div style={{ padding: '1.5rem', maxWidth: 960 }}>
      <div className="top-bar">
        <h2>Configurar Jeopardy</h2>
        <button className="btn btn-primary" onClick={onStart}>▶ Iniciar Jogo</button>
      </div>

      <div className="field">
        <label>Título do evento</label>
        <input
          type="text"
          value={state.title}
          onChange={e => setField('title', e.target.value)}
          placeholder="Ex: Jeopardy de Anime — Temporada 2"
        />
      </div>

      {/* Controles de linhas */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.5rem' }}>
        <span className="section-title" style={{ margin: 0 }}>Linhas: {numRows}</span>
        <button className="btn" onClick={onAddRow} style={{ fontSize: 13, padding: '5px 12px' }}>
          + Adicionar linha
        </button>
        {numRows > 1 && (
          <button className="btn" onClick={onRemoveRow} style={{ fontSize: 13, padding: '5px 12px', color: '#993C1D', borderColor: '#993C1D' }}>
            − Remover última
          </button>
        )}
      </div>

      <div className="section-title">Categorias e perguntas</div>

      {state.categories.map((cat, ci) => (
        <div key={ci} className="q-card">
          <input
            type="text"
            value={cat.name}
            onChange={e => setCatName(ci, e.target.value)}
            placeholder={`Nome da categoria ${ci + 1}`}
            style={{ fontWeight: 500, fontSize: 15, marginBottom: 8 }}
          />

          {cat.questions.map((q, row) => (
            <div key={row} style={{ borderTop: '0.5px solid var(--border)', paddingTop: 10, marginTop: 10 }}>

              {/* Pontuação editável por linha dentro desta categoria */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span className="section-title" style={{ margin: 0 }}>Linha {row + 1} —</span>
                <input
                  type="number"
                  value={q.points}
                  onChange={e => setRowPoints(ci, row, e.target.value)}
                  style={{ width: 80, padding: '3px 8px', fontSize: 13 }}
                />
                <span style={{ fontSize: 13, color: 'var(--text2)' }}>pts</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {/* Pergunta */}
                <div>
                  <label>Pergunta — texto</label>
                  <textarea
                    value={q.qText}
                    onChange={e => setQAText(ci, row, 'qText', e.target.value)}
                    placeholder="Escreva a pergunta..."
                  />
                  <label style={{ marginTop: 6 }}>Mídia da pergunta</label>
                  <div className="media-area">
                    <MediaList
                      mediaList={q.qMedia}
                      onRemove={mi => removeMedia(ci, row, 'qMedia', mi)}
                    />
                    <MediaUpload onAdd={media => addMedia(ci, row, 'qMedia', media)} />
                  </div>
                </div>

                {/* Resposta */}
                <div>
                  <label>Resposta — texto</label>
                  <textarea
                    value={q.aText}
                    onChange={e => setQAText(ci, row, 'aText', e.target.value)}
                    placeholder="Escreva a resposta..."
                  />
                  <label style={{ marginTop: 6 }}>Mídia da resposta</label>
                  <div className="media-area">
                    <MediaList
                      mediaList={q.aMedia}
                      onRemove={mi => removeMedia(ci, row, 'aMedia', mi)}
                    />
                    <MediaUpload onAdd={media => addMedia(ci, row, 'aMedia', media)} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
import { readFileAsMedia } from '../initialState'

export function MediaList({ mediaList, onRemove }) {
  if (!mediaList || mediaList.length === 0) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
      {mediaList.map((m, i) => (
        <div
          key={i}
          style={{
            position: 'relative',
            border: '0.5px solid var(--border)',
            borderRadius: 8,
            overflow: 'hidden',
            background: 'var(--bg)',
            // display block em vez de inline-block elimina o espaço branco lateral
            display: 'block',
            width: '100%',
          }}
        >
          {m.type === 'image' && (
            <img
              src={m.data}
              alt={m.name}
              style={{
                display: 'block',
                width: '100%',        // ocupa toda a largura do container
                height: 'auto',       // altura proporcional à imagem
                objectFit: 'contain',
              }}
            />
          )}
          {m.type === 'audio' && (
            <div style={{ padding: '10px 12px' }}>
              <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 6 }}>{m.name}</p>
              <audio controls src={m.data} style={{ width: '100%' }} />
            </div>
          )}
          {m.type === 'video' && (
            <div style={{ padding: '10px 12px' }}>
              <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 6 }}>{m.name}</p>
              <video controls src={m.data} style={{ width: '100%', maxHeight: '420px', borderRadius: 4 }} />
            </div>
          )}
          {onRemove && (
            <button
              onClick={() => onRemove(i)}
              style={{
                position: 'absolute', top: 6, right: 6,
                background: 'rgba(153,60,29,0.88)', color: '#fff',
                border: 'none', borderRadius: 6,
                cursor: 'pointer', fontSize: 12,
                padding: '3px 8px', lineHeight: 1.4,
              }}
            >
              ✕ remover
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export function MediaUpload({ onAdd }) {
  async function handleChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const media = await readFileAsMedia(file)
    onAdd(media)
    e.target.value = ''
  }

  return (
    <label className="btn" style={{ cursor: 'pointer', fontSize: 12, marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      ↑ Adicionar imagem/áudio
      <input type="file" accept="image/*,audio/*,video/*" style={{ display: 'none' }} onChange={handleChange} />
    </label>
  )
}
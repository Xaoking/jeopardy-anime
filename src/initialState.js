const NUM_CATS = 5

// Cria uma linha nova vazia (usada tanto no início quanto ao adicionar linha)
export function createEmptyRow(points) {
  return {
    points,
    qText: '',
    qMedia: [],
    aText: '',
    aMedia: [],
  }
}

export function createInitialState() {
  const defaultPoints = [100, 200, 300, 400]
  return {
    title: 'Jeopardy de Anime',
    categories: Array.from({ length: NUM_CATS }, (_, i) => ({
      name: `Categoria ${i + 1}`,
      // Cada categoria tem suas próprias linhas com pontuação independente
      questions: defaultPoints.map(pts => createEmptyRow(pts)),
    })),
    // done também fica por categoria, com tamanho dinâmico
    done: Array.from({ length: NUM_CATS }, () => Array(defaultPoints.length).fill(false)),
  }
}

// Lê um File e retorna { type, data, name } em base64
export function readFileAsMedia(file) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      let mediaType = 'audio'
        
        if (file.type.startsWith('image')){
          mediaType = 'image'
        } else if (file.type.startsWith('video')) {
          mediaType = 'video'
        }
        
      resolve({
        type: mediaType,
        data: e.target.result,
        name: file.name,
      })
    }
    reader.readAsDataURL(file)
  })
}
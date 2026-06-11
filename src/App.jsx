import { useState } from 'react'
import { createInitialState, createEmptyRow } from './initialState'
import { SetupScreen } from './components/SetupScreen'
import { BoardScreen } from './components/BoardScreen'
import { QuestionScreen, AnswerScreen } from './components/QAScreens'
import './App.css'

export default function App() {
  const [state, setState] = useState(createInitialState)
  const [screen, setScreen] = useState('setup')
  const [currentCat, setCurrentCat] = useState(0)
  const [currentRow, setCurrentRow] = useState(0)

  // Lista de jogadores: { name: string, score: number }
  const [players, setPlayers] = useState([])

  // --- Navegação ---
  function goToBoard() { setScreen('board') }
  function goToSetup() { setScreen('setup') }
  function goToQuestion(ci, row) { setCurrentCat(ci); setCurrentRow(row); setScreen('question') }
  function goToAnswer() { setScreen('answer') }

  // --- Jogo ---
  function toggleDone() {
    setState(prev => {
      const done = prev.done.map(col => [...col])
      done[currentCat][currentRow] = !done[currentCat][currentRow]
      return { ...prev, done }
    })
  }

  function addRow() {
    setState(prev => {
      const categories = prev.categories.map(cat => {
        const lastPts = cat.questions[cat.questions.length - 1]?.points ?? 100
        return { ...cat, questions: [...cat.questions, createEmptyRow(lastPts + 100)] }
      })
      const done = prev.done.map(col => [...col, false])
      return { ...prev, categories, done }
    })
  }

  function removeLastRow() {
    setState(prev => {
      if (prev.categories[0].questions.length <= 1) return prev
      const categories = prev.categories.map(cat => ({ ...cat, questions: cat.questions.slice(0, -1) }))
      const done = prev.done.map(col => col.slice(0, -1))
      return { ...prev, categories, done }
    })
  }

  // --- Jogadores ---
  function addPlayer(name) {
    setPlayers(prev => [...prev, { name, score: 0 }])
  }

  function removePlayer(index) {
    setPlayers(prev => prev.filter((_, i) => i !== index))
  }

  function renamePlayer(index, name) {
    setPlayers(prev => prev.map((p, i) => i === index ? { ...p, name } : p))
  }

  // Soma os pontos da questão atual ao jogador escolhido
  function awardPoints(playerIndex, points) {
    setPlayers(prev => prev.map((p, i) =>
      i === playerIndex ? { ...p, score: p.score + points } : p
    ))
  }

  return (
    <>
      {screen === 'setup' && (
        <SetupScreen
          state={state}
          setState={setState}
          onStart={goToBoard}
          onAddRow={addRow}
          onRemoveRow={removeLastRow}
        />
      )}
      {screen === 'board' && (
        <BoardScreen
          state={state}
          players={players}
          onSelectCell={goToQuestion}
          onGoSetup={goToSetup}
          onAddPlayer={addPlayer}
          onRemovePlayer={removePlayer}
          onRenamePlayer={renamePlayer}
        />
      )}
      {screen === 'question' && (
        <QuestionScreen
          state={state}
          currentCat={currentCat}
          currentRow={currentRow}
          onShowAnswer={goToAnswer}
          onBack={goToBoard}
        />
      )}
      {screen === 'answer' && (
        <AnswerScreen
          state={state}
          currentCat={currentCat}
          currentRow={currentRow}
          players={players}
          onToggleDone={toggleDone}
          onAwardPoints={awardPoints}
          onBack={goToBoard}
        />
      )}
    </>
  )
}
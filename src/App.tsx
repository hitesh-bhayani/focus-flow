import { useState, useEffect, useCallback } from 'react'

function App() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)

  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(25 * 60)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    let interval: number | undefined
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsRunning(false)
    }
    return () => clearInterval(interval)
  }, [isRunning, timeLeft])

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center text-slate-200 font-sans p-4">
      <div className="max-w-md w-full text-center space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-white">Focus Flow</h1>
          <p className="text-slate-400">Master your time, one session at a time.</p>
        </header>

        <main className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-12 rounded-3xl shadow-2xl space-y-8 transition-all hover:border-slate-600">
          <div className="relative">
            <div className="text-8xl font-black tabular-nums tracking-tighter text-white drop-shadow-sm">
              {formatTime(timeLeft)}
            </div>
            <div className="absolute -inset-4 bg-purple-500/10 blur-2xl rounded-full -z-10 animate-pulse" />
          </div>

          <div className="flex gap-4 justify-center pt-4">
            <button
              onClick={toggleTimer}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all transform active:scale-95 ${
                isRunning 
                ? 'bg-amber-500 hover:bg-amber-400 text-amber-950 shadow-lg shadow-amber-500/20' 
                : 'bg-emerald-500 hover:bg-emerald-400 text-emerald-950 shadow-lg shadow-emerald-500/20'
              }`}
            >
              {isRunning ? 'Pause' : 'Start Focus'}
            </button>
            <button
              onClick={resetTimer}
              className="px-8 py-3 rounded-xl font-bold text-lg bg-slate-700 hover:bg-slate-600 text-white transition-all transform active:scale-95"
            >
              Reset
            </button>
          </div>
        </main>

        <footer className="pt-8 text-sm text-slate-500">
          <p>Day 1: 30-Minute Frontend Challenge</p>
        </footer>
      </div>
    </div>
  )
}

export default App

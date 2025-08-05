
import { useState } from 'react'

export default function Home() {
  const [number, setNumber] = useState(null)

  const handleClick = async () => {
    const res = await fetch('/api/generate', { method: 'POST' })
    const data = await res.json()
    setNumber(data.number)
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>🎲 Random Number Generator</h1>
      <button onClick={handleClick} style={{ padding: '1rem', fontSize: '1.2rem' }}>
        Get a number
      </button>
      {number !== null && <p>Your number: <strong>{number}</strong></p>}
    </main>
  )
}

import { useState } from 'react'
import './App.css'

function App() {
  const [review, setReview] = useState('')
  const [sentiment, setSentiment] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSentiment('')
    try {
      const res = await fetch('/api/sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ review }),
      })
      if (!res.ok) throw new Error(`Server returned ${res.status}`)
      const data = await res.json()
      setSentiment(data.sentiment)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="analyzer">
      <h1>Coffee Review Sentiment</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Enter a coffee review…"
          rows={4}
        />
        <button type="submit" disabled={loading || !review.trim()}>
          {loading ? 'Analyzing…' : 'Analyze'}
        </button>
      </form>
      {sentiment && (
        <p className={`result ${sentiment.toLowerCase()}`}>{sentiment}</p>
      )}
      {error && <p className="error">{error}</p>}
    </main>
  )
}

export default App

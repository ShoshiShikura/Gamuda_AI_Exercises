import { useState } from 'react'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleFileChange(e) {
    const selected = e.target.files[0]
    if (preview) URL.revokeObjectURL(preview)
    setFile(selected || null)
    setPreview(selected ? URL.createObjectURL(selected) : '')
    setAnalysis('')
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setAnalysis('')
    try {
      const body = new FormData()
      body.append('file', file)
      const res = await fetch('/api/analyze-image', { method: 'POST', body })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.detail || `Server returned ${res.status}`)
      setAnalysis(data.analysis)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="analyzer">
      <h1>Food Nutrition Analyzer</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/jpeg,image/png"
          onChange={handleFileChange}
        />
        {preview && <img className="preview" src={preview} alt="Selected food" />}
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Analyzing…' : 'Analyze'}
        </button>
      </form>
      {analysis && <pre className="analysis">{analysis}</pre>}
      {error && <p className="error">{error}</p>}
    </main>
  )
}

export default App

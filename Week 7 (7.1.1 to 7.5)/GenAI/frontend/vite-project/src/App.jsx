import { useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:8000/translate'
const LANGUAGES = [
  'English', 'German', 'French', 'Spanish', 'Italian', 'Portuguese',
  'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Russian',
]

function LanguageSelect({ id, label, value, onChange }) {
  return (
    <label htmlFor={id}>
      {label}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {LANGUAGES.map((l) => (
          <option key={l}>{l}</option>
        ))}
      </select>
    </label>
  )
}

function App() {
  const [inputLanguage, setInputLanguage] = useState('English')
  const [outputLanguage, setOutputLanguage] = useState('German')
  const [text, setText] = useState('')
  const [translated, setTranslated] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function translate() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input_language: inputLanguage,
          output_language: outputLanguage,
          text_input: text,
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setTranslated((await res.json()).translated_text)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="translator">
      <h1>Text Translator</h1>
      <div className="selects">
        <LanguageSelect id="in-lang" label="Input language" value={inputLanguage} onChange={setInputLanguage} />
        <LanguageSelect id="out-lang" label="Output language" value={outputLanguage} onChange={setOutputLanguage} />
      </div>
      <div className="panes">
        <textarea
          aria-label="Text to translate"
          placeholder="Enter text to translate"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <textarea aria-label="Translation" placeholder="Translation" value={translated} readOnly />
      </div>
      <button type="button" onClick={translate} disabled={loading || !text.trim()}>
        {loading ? 'Translating…' : 'Translate'}
      </button>
      {error && <p role="alert" className="error">{error}</p>}
    </main>
  )
}

export default App

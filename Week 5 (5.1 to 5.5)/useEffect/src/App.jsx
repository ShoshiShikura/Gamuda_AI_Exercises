import { useState } from 'react'
import UserProfile from './component/example-3'
import './App.css'

function App() {
  const [userId, setUserId] = useState('1')

  return (
    <main className="app">
      <header className="app-header">
        <h1>User Profiles</h1>
        <label htmlFor="user-select">Choose a user</label>
        <select
          id="user-select"
          value={userId}
          onChange={(event) => setUserId(event.target.value)}
        >
          <option value="1">John Doe</option>
          <option value="2">Jane Smith</option>
        </select>
      </header>
      <UserProfile userId={userId} />
    </main>
  )
}

export default App

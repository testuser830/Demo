import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchMessage() {
      try {
        const response = await fetch('http://localhost:5000/api/hello')
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setMessage(data.message)
      } catch (requestError) {
        setError(requestError.message)
      }
    }

    fetchMessage()
  }, [])

  return (
    <main className="hello-card">
      <h1>Frontend + Backend</h1>
      <p className="connection-status">
        {error ? 'Could not connect to the backend.' : message || 'Connecting to the backend...'}
      </p>
      {error && <p className="connection-error">{error}</p>}
    </main>
  )
}

export default App

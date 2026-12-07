const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 5000
 
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
  }),
)

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World from the backend!' })
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})

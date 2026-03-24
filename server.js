const express = require('express')
const jwt = require('jsonwebtoken')

const app = express()
const PORT = 3001

const WORKSPACE_KEY = 'e6963af7-4134-4039-b162-b135464760f7'
const WORKSPACE_SECRET = process.env.MEMBRANE_WORKSPACE_SECRET

if (!WORKSPACE_SECRET) {
  console.error('ERROR: Set MEMBRANE_WORKSPACE_SECRET environment variable.')
  console.error('Get it from https://console.integration.app/w/0/settings')
  process.exit(1)
}

app.get('/api/membrane-token', (req, res) => {
  const token = jwt.sign(
    { id: 'demo-customer-1', name: 'Demo Customer' },
    WORKSPACE_SECRET,
    { issuer: WORKSPACE_KEY, expiresIn: 7200, algorithm: 'HS512' }
  )
  res.json({ token })
})

app.listen(PORT, () => {
  console.log(`Token server running on http://localhost:${PORT}`)
})

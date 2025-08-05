
let results = []

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const roll = Math.random()
  const number = roll < 0.9
    ? Math.floor(Math.random() * 31)
    : Math.floor(Math.random() * 69) + 31

  const result = {
    number,
    timestamp: new Date().toISOString(),
  }
  results.push(result)

  if (results.length > 100) results.shift()

  res.status(200).json({ number })
}

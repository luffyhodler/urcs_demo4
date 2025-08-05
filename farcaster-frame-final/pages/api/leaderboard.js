
export const config = { api: { bodyParser: true } }

let results = []

export default function leaderboardHandler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const top = [...results]
    .sort((a, b) => b.number - a.number)
    .slice(0, 10)

  res.status(200).json({ leaderboard: top })
}

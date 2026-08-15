import express from 'express'

const router = express.Router()

router.get('/internal/storage', (_req, res) => {
  const storageKey = process.env.STORAGE_ENCRYPTION_KEY || ''

  if (!storageKey) {
    return res.status(500).json({
      error: 'Storage configuration unavailable',
    })
  }

  res.setHeader('Cache-Control', 'no-store')

  return res.json({
    key: storageKey,
  })
})

export default router

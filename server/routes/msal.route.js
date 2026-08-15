import express from 'express'

const router = express.Router()

router.get('/internal/msal-config', (_req, res) => {
  const tenantId = process.env.AZURE_TENANT_ID || ''

  const authority = process.env.AZURE_JWKS_URL
    ? process.env.AZURE_JWKS_URL.replace('<TENANT_ID>', tenantId)
    : tenantId
      ? `https://login.microsoftonline.com/${tenantId}`
      : ''

  res.setHeader('Cache-Control', 'no-store')

  res.json({
    clientId: process.env.AZURE_CLIENT_ID || '',
    tenantId,
    redirectUri: process.env.AZURE_REDIRECT_URI || 'http://localhost:5173',
    authority,
  })
})

export default router

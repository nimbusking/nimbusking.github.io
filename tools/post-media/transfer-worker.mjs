// Only the signed per-request headers reach this process, never parent credentials.
import { httpsRequest } from '../../catalog/tools/media-transfer-s3.mjs'

process.on('message', async ({ id, req }) => {
  let response = { status: -1 }
  try {
    if (/^https:\/\/[a-f0-9]{32}\.r2\.cloudflarestorage\.com\/nimbusk-media\/posts\/v1\/[a-f0-9]{64}\.(jpg|png|gif|webp)$/.test(req.url) &&
        ['HEAD', 'GET', 'PUT'].includes(req.method) &&
        (req.method !== 'PUT' || req.headers['if-none-match'] === '*'))
      response = await httpsRequest(req)
  } catch {
    // Do not forward transport error details or credentials to the parent.
  }
  if (process.connected) process.send({ id, response })
})

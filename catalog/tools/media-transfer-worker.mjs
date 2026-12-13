// Internal IPC worker. It has no access to the parent signing secret or workflow environment.
import { httpsRequest, signedRequest } from './media-transfer-s3.mjs'

process.once('message', ({ session }) => {
  process.on('message', async ({ op, id }) => {
    let result
    try {
      result = await httpsRequest(signedRequest(session, op))
    } catch {
      result = { status: -1 }
    }
    if (process.connected) process.send({ id, result })
  })
})

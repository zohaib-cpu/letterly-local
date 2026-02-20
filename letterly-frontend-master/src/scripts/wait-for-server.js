/* eslint-disable max-len */
const http = require('http')

/**
 * Wait for a server to be ready by checking if it responds to HTTP requests
 * @param {string} host - The host to check (default: 'localhost')
 * @param {number} port - The port to check
 * @param {number} timeout - Maximum time to wait in milliseconds (default: 60000)
 * @param {number} interval - Time between checks in milliseconds (default: 1000)
 * @returns {Promise<void>}
 */
async function waitForServer(host = 'localhost', port, timeout = 60000, interval = 1000) {
  const startTime = Date.now()

  console.log(`🔄 Waiting for server at ${host}:${port} to be ready...`)

  return new Promise((resolve, reject) => {
    const checkServer = () => {
      const currentTime = Date.now()

      if (currentTime - startTime > timeout) {
        reject(
          new Error(`❌ Timeout: Server at ${host}:${port} did not respond within ${timeout}ms`)
        )
        return
      }

      const req = http.request(
        {
          host,
          port,
          method: 'GET',
          path: '/',
          timeout: 5000
        },
        (res) => {
          console.log(`✅ Server at ${host}:${port} is ready! (Status: ${res.statusCode})`)
          resolve()
        }
      )

      req.on('error', (err) => {
        // Server not ready yet, continue checking
        process.stdout.write('.')
        setTimeout(checkServer, interval)
      })

      req.on('timeout', () => {
        req.destroy()
        process.stdout.write('.')
        setTimeout(checkServer, interval)
      })

      req.end()
    }

    checkServer()
  })
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2)
  const port = parseInt(args[0]) || 3001
  const host = args[1] || 'localhost'
  const timeout = parseInt(args[2]) || 60000

  waitForServer(host, port, timeout)
    .then(() => {
      console.log(`\n🚀 Server is ready! Proceeding with next command...`)
      process.exit(0)
    })
    .catch((error) => {
      console.error(`\n${error.message}`)
      process.exit(1)
    })
}

module.exports = { waitForServer }

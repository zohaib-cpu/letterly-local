/* eslint-disable max-len */
/**
 * Development script to start frontend, backend, and Stripe CLI together
 *
 * Environment variables:
 *   BACKEND_PORT - Backend server port (default: 3001)
 *   PORT or FRONTEND_PORT - Frontend server port (default: 3000)
 *   NODE_ENV - Environment mode (production/staging skips Stripe CLI)
 */
const { spawn, exec } = require('child_process')
const http = require('http')
const path = require('path')
const fs = require('fs')

/**
 * Check if a server is running on a specific port
 * @param {string} host - The host to check
 * @param {number} port - The port to check
 * @returns {Promise<boolean>}
 */
async function isServerRunning(host = 'localhost', port) {
  return new Promise((resolve) => {
    const req = http.request(
      {
        host,
        port,
        method: 'GET',
        path: '/',
        timeout: 2000
      },
      (res) => {
        resolve(true)
      }
    )

    req.on('error', () => {
      resolve(false)
    })

    req.on('timeout', () => {
      req.destroy()
      resolve(false)
    })

    req.end()
  })
}

/**
 * Check if a port is in use (regardless of HTTP response)
 * @param {string} host - The host to check
 * @param {number} port - The port to check
 * @returns {Promise<boolean>}
 */
async function isPortInUse(host = 'localhost', port) {
  return new Promise((resolve) => {
    const net = require('net')
    const server = net.createServer()

    server.listen(port, host, () => {
      server.once('close', () => {
        resolve(false) // Port is available
      })
      server.close()
    })

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        resolve(true) // Port is in use
      } else {
        resolve(false) // Other error, assume available
      }
    })
  })
}

/**
 * Wait for a server to be ready
 * @param {string} host - The host to check
 * @param {number} port - The port to check
 * @param {number} timeout - Maximum time to wait in milliseconds
 * @param {number} interval - Time between checks in milliseconds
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

/**
 * Kill a process on a specific port
 * @param {number} port - The port to free
 * @returns {Promise<boolean>} - True if a process was killed, false otherwise
 */
async function killProcessOnPort(port) {
  return new Promise((resolve) => {
    exec(`lsof -ti:${port}`, (error, stdout) => {
      if (error || !stdout.trim()) {
        resolve(false) // No process found
        return
      }

      const pid = stdout.trim()
      console.log(`🔄 Found process ${pid} on port ${port}. Attempting to kill it...`)

      exec(`kill -9 ${pid}`, (killError) => {
        if (killError) {
          console.error(`⚠️  Failed to kill process ${pid}: ${killError.message}`)
          resolve(false)
        } else {
          console.log(`✅ Killed process ${pid} on port ${port}`)
          // Wait a moment for the port to be released
          setTimeout(() => resolve(true), 500)
        }
      })
    })
  })
}

/**
 * Start the backend server if it's not already running
 * @returns {Promise<ChildProcess|null>}
 */
async function startBackendIfNeeded() {
  const backendPort = parseInt(process.env.BACKEND_PORT || '3001', 10)
  const isRunning = await isServerRunning('localhost', backendPort)
  const portInUse = await isPortInUse('localhost', backendPort)

  if (isRunning) {
    console.log(`✅ Backend server is already running on port ${backendPort}`)
    return null
  }

  if (portInUse) {
    console.log(`⚠️  Port ${backendPort} is in use by another process (not responding to HTTP).`)
    console.log(`🔄 Attempting to free the port...`)

    const killed = await killProcessOnPort(backendPort)

    if (!killed) {
      console.log(`❌ Could not free port ${backendPort}. Skipping backend startup.`)
      console.log(`💡 Please manually kill the process: lsof -ti:${backendPort} | xargs kill -9`)
      return null
    }

    // Verify port is now free
    const stillInUse = await isPortInUse('localhost', backendPort)
    if (stillInUse) {
      console.log(
        `❌ Port ${backendPort} is still in use after kill attempt. Skipping backend startup.`
      )
      return null
    }

    console.log(`✅ Port ${backendPort} is now free. Proceeding with backend startup...`)
  }

  console.log(`🚀 Backend server not detected. Starting backend server...`)

  // Get the backend directory path (sibling folder: letterly-backend-main or letterly-backend)
  const parentDir = path.resolve(__dirname, '../../..')
  const backendDir =
    fs.existsSync(path.join(parentDir, 'letterly-backend-main')) ?
      path.join(parentDir, 'letterly-backend-main')
    : path.join(parentDir, 'letterly-backend')

  // Check if backend directory exists
  if (!fs.existsSync(backendDir)) {
    throw new Error(
      `❌ Backend directory not found. Looked for letterly-backend-main or letterly-backend in: ${parentDir}\n` +
        `💡 Make sure the backend folder exists as a sibling to letterly-frontend-master`
    )
  }

  // Check if backend package.json exists
  const backendPackageJson = path.join(backendDir, 'package.json')
  if (!fs.existsSync(backendPackageJson)) {
    throw new Error(
      `❌ Backend package.json not found at: ${backendPackageJson}\n` +
        `💡 Make sure the letterly-backend directory is a valid Node.js project`
    )
  }

  console.log(`📁 Starting backend from: ${backendDir}`)

  // Start the backend server
  const backendProcess = spawn('npm', ['run', 'start:dev'], {
    cwd: backendDir,
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true
  })

  // Handle backend output with prefixes
  backendProcess.stdout.on('data', (data) => {
    const lines = data.toString().split('\n')
    lines.forEach((line) => {
      if (line.trim()) {
        console.log(`[BACKEND] ${line}`)
      }
    })
  })

  backendProcess.stderr.on('data', (data) => {
    const lines = data.toString().split('\n')
    lines.forEach((line) => {
      if (line.trim()) {
        console.error(`[BACKEND ERROR] ${line}`)
      }
    })
  })

  backendProcess.on('close', (code) => {
    if (code !== 0) {
      console.error(`❌ Backend process exited with code ${code}`)
    }
  })

  // Wait for backend to be ready, but catch port conflicts
  try {
    await waitForServer('localhost', backendPort, 120000, 2000)
  } catch (error) {
    // Check if it's a port conflict error
    if (error.message && error.message.includes('EADDRINUSE')) {
      console.error(
        `\n❌ Port ${backendPort} is already in use!\n` +
          `💡 To fix this, run: lsof -ti:${backendPort} | xargs kill -9\n` +
          `   Or find and kill the process manually.\n`
      )
      backendProcess.kill('SIGTERM')
      throw new Error(`Port ${backendPort} conflict detected`)
    }
    throw error
  }

  return backendProcess
}

/**
 * Start Stripe CLI webhook forwarding (optional)
 * Only runs in local/development environments
 * @returns {Promise<ChildProcess|null>}
 */
async function startStripeCli() {
  // Only run Stripe CLI in local/development environments
  const nodeEnv = process.env.NODE_ENV || 'development'
  const isProduction = nodeEnv === 'production'
  const isStaging = nodeEnv === 'staging'

  if (isProduction || isStaging) {
    console.log(
      `⚠️  Stripe CLI skipped in ${nodeEnv} environment. Webhooks should be configured in Stripe Dashboard.`
    )
    return null
  }

  // Check if Stripe CLI is available
  const checkStripeCli = spawn('stripe', ['--version'], {
    stdio: 'pipe',
    shell: true
  })

  return new Promise((resolve) => {
    checkStripeCli.on('close', (code) => {
      if (code !== 0) {
        console.log(
          '⚠️  Stripe CLI not found. Webhook forwarding will be skipped.\n' +
            '💡 Install Stripe CLI for subscription testing: https://stripe.com/docs/stripe-cli'
        )
        resolve(null)
        return
      }

      console.log('🔔 Starting Stripe webhook forwarding...')

      // Get backend port from environment or use default
      const backendPort = parseInt(process.env.BACKEND_PORT || '3001', 10)
      const webhookUrl = `localhost:${backendPort}/static/payments/webhooks/stripe`

      const stripeProcess = spawn('stripe', ['listen', '--forward-to', webhookUrl], {
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: true
      })

      // Function to process Stripe CLI output and extract webhook secret
      const processStripeOutput = (data, isError = false) => {
        const output = data.toString()
        const lines = output.split('\n')

        // Debug: Uncomment to see all raw output
        // console.log('[STRIPE DEBUG]', JSON.stringify(output))

        lines.forEach((line) => {
          if (line.trim()) {
            // Extract webhook secret if present (more flexible regex)
            const webhookSecretMatch = line.match(/whsec_[a-zA-Z0-9_]+/)
            if (webhookSecretMatch) {
              const webhookSecret = webhookSecretMatch[0]
              console.log(`[STRIPE] ${line}`)
              console.log(
                `\n💡 To update webhook secret in database, run:\n` +
                  `   cd letterly-backend && ./scripts/update-stripe-webhook-secret.sh ${webhookSecret}\n`
              )
            } else if (
              line.includes('webhook signing secret') ||
              line.includes('Ready!') ||
              line.includes('whsec_')
            ) {
              // Show the line and try to extract secret from it
              console.log(`[STRIPE] ${line}`)
              // Try to find secret in the line even if format is slightly different
              const secretMatch = line.match(/whsec_[a-zA-Z0-9_]+/)
              if (secretMatch) {
                const webhookSecret = secretMatch[0]
                console.log(
                  `\n💡 To update webhook secret in database, run:\n` +
                    `   cd letterly-backend && ./scripts/update-stripe-webhook-secret.sh ${webhookSecret}\n`
                )
              }
            } else if (isError) {
              console.error(`[STRIPE ERROR] ${line}`)
            }
          }
        })
      }

      // Handle Stripe CLI stdout
      stripeProcess.stdout.on('data', (data) => {
        processStripeOutput(data, false)
      })

      // Handle Stripe CLI stderr (webhook secret might be here)
      stripeProcess.stderr.on('data', (data) => {
        processStripeOutput(data, true)
      })

      stripeProcess.on('close', (code) => {
        if (code !== 0) {
          console.error(`❌ Stripe CLI process exited with code ${code}`)
        }
      })

      // Give it a moment to start and extract webhook secret
      setTimeout(() => {
        resolve(stripeProcess)
      }, 1000)
    })
  })
}

/**
 * Start the frontend development server
 * @returns {Promise<ChildProcess>}
 */
async function startFrontend() {
  // Check if frontend default port is available
  const frontendPort = parseInt(process.env.PORT || process.env.FRONTEND_PORT || '3000', 10)
  const frontendPortInUse = await isPortInUse('localhost', frontendPort)

  if (frontendPortInUse) {
    console.log(
      `⚠️  Port ${frontendPort} is in use. Next.js will automatically find an available port.`
    )
  }

  console.log('🔧 Generating API client...')

  // Generate API client first
  const generateApi = spawn('yarn', ['generate-api-client'], {
    stdio: 'inherit',
    shell: true
  })

  return new Promise((resolve, reject) => {
    generateApi.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`❌ API client generation failed with code ${code}`))
        return
      }

      console.log('✅ API client generated successfully!')
      console.log('🚀 Starting Next.js development server...\n')

      // Start Next.js dev server
      const frontendProcess = spawn('next', ['dev'], {
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: true
      })

      let frontendUrl = `http://localhost:${frontendPort}`

      // Handle frontend output with prefixes
      frontendProcess.stdout.on('data', (data) => {
        const lines = data.toString().split('\n')
        lines.forEach((line) => {
          if (line.trim()) {
            console.log(`[FRONTEND] ${line}`)

            // Extract the actual URL if Next.js uses a different port
            const urlMatch = line.match(/- Local:\s+(http:\/\/localhost:\d+)/)
            if (urlMatch) {
              frontendUrl = urlMatch[1]
            }
          }
        })
      })

      frontendProcess.stderr.on('data', (data) => {
        const lines = data.toString().split('\n')
        lines.forEach((line) => {
          if (line.trim()) {
            // Check if it's a port conflict warning
            if (line.includes('Port') && line.includes('is in use')) {
              console.log(`[FRONTEND INFO] ${line}`)
            } else {
              console.error(`[FRONTEND ERROR] ${line}`)
            }
          }
        })
      })

      frontendProcess.on('close', (code) => {
        console.log(`Frontend process exited with code ${code}`)
      })

      // Store the URL for later use
      frontendProcess.frontendUrl = frontendUrl

      resolve(frontendProcess)
    })
  })
}

/**
 * Main function to start both backend and frontend
 */
async function devWithBackend() {
  let backendProcess = null
  let frontendProcess = null
  let stripeProcess = null

  try {
    // Start backend if needed
    backendProcess = await startBackendIfNeeded()

    // Start Stripe CLI (optional, won't fail if not available)
    stripeProcess = await startStripeCli()

    // Start frontend
    frontendProcess = await startFrontend()

    // Wait a moment for the frontend to fully start and detect its URL
    setTimeout(() => {
      const backendPort = parseInt(process.env.BACKEND_PORT || '3001', 10)
      const frontendPort = parseInt(process.env.PORT || process.env.FRONTEND_PORT || '3000', 10)

      console.log('\n🎉 Development servers are running!')
      console.log(
        `📱 Frontend: ${frontendProcess.frontendUrl || `http://localhost:${frontendPort}`}`
      )
      console.log(`🔧 Backend: http://localhost:${backendPort}`)
      if (stripeProcess) {
        console.log('💳 Stripe: Webhook forwarding active')
      }
      console.log('\nPress Ctrl+C to stop all servers\n')
    }, 2000)

    // Handle process termination
    const cleanup = (signal) => {
      console.log(`\n🛑 Received ${signal}. Shutting down servers...`)

      if (frontendProcess) {
        console.log('🔄 Stopping frontend server...')
        frontendProcess.kill(signal)
      }

      if (stripeProcess) {
        console.log('🔄 Stopping Stripe CLI...')
        stripeProcess.kill(signal)
      }

      if (backendProcess) {
        console.log('🔄 Stopping backend server...')
        backendProcess.kill(signal)
      }

      // Give processes time to cleanup, then force exit
      setTimeout(() => {
        console.log('✅ All servers stopped')
        process.exit(0)
      }, 2000)
    }

    process.on('SIGINT', () => cleanup('SIGINT'))
    process.on('SIGTERM', () => cleanup('SIGTERM'))

    // Keep the process alive
    process.stdin.resume()
  } catch (error) {
    console.error(error.message)

    if (error.message.includes('Backend directory not found')) {
      console.error('\n💡 Make sure you have the following directory structure:')
      console.error('   workspace/')
      console.error('   ├── letterly-frontend/  (current directory)')
      console.error('   └── letterly-backend/   (sibling directory)')
    } else {
      console.error('\n💡 You can also use "yarn dev" to wait for an existing backend server')
      console.error('💡 Or use "yarn dev:no-wait" to skip the server check entirely')
    }

    process.exit(1)
  }
}

// Run the script
devWithBackend()

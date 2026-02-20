/* eslint-disable max-len */
const { spawn } = require('child_process')
const { waitForServer } = require('./wait-for-server')

/**
 * Wait for the backend server and then start the development server
 */
async function waitAndDev() {
  try {
    // Wait for backend server on port 3001
    await waitForServer('localhost', 3001, 60000, 2000)

    console.log('🎯 Backend server is ready! Starting frontend development server...\n')

    // Generate API client first
    console.log('🔧 Generating API client...')
    const generateApi = spawn('yarn', ['generate-api-client'], {
      stdio: 'inherit',
      shell: true
    })

    generateApi.on('close', (code) => {
      if (code !== 0) {
        console.error(`❌ API client generation failed with code ${code}`)
        process.exit(code)
      }

      console.log('✅ API client generated successfully!')
      console.log('🚀 Starting Next.js development server...\n')

      // Start Next.js dev server
      const nextDev = spawn('next', ['dev'], {
        stdio: 'inherit',
        shell: true
      })

      nextDev.on('close', (code) => {
        process.exit(code)
      })

      // Handle process termination
      process.on('SIGINT', () => {
        console.log('\n🛑 Shutting down development server...')
        nextDev.kill('SIGINT')
      })

      process.on('SIGTERM', () => {
        console.log('\n🛑 Shutting down development server...')
        nextDev.kill('SIGTERM')
      })
    })
  } catch (error) {
    console.error(error.message)
    console.error('\n💡 Make sure your backend server is running on port 3001')
    console.error('💡 You can also use "yarn dev:no-wait" to skip the server check')
    process.exit(1)
  }
}

// Run the script
waitAndDev()

/* eslint-disable max-len */
const axios = require('axios')
const { generateApi } = require('swagger-typescript-api')
const path = require('path')
const fs = require('fs-extra')

const dotenv = require('dotenv')
dotenv.config()
// Load .env.local so "yarn dev" gets API_URL when it runs this script
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

// Debug info
console.log(`🔍 Debug Info:`)
console.log(`  Node version: ${process.version}`)
console.log(`  Platform: ${process.platform}`)
console.log(`  Arch: ${process.arch}`)
try {
  const packageJson = require('swagger-typescript-api/package.json')
  console.log(`  swagger-typescript-api version: ${packageJson.version}`)
} catch (e) {
  console.log(`  swagger-typescript-api version: unknown`)
}

// Config
const apiSpec = new URL('/documentation-json', process.env.API_URL)
const outputFileName = 'LetterlyApi.ts'

const tempOutputPath = path.resolve(process.cwd(), `./tmp/generated-api`)
const finalOutputPath = path.resolve(process.cwd(), `./src/services`)

axios
  .request({
    url: apiSpec.href,
    method: 'get',
    headers: {
      'User-Agent': 'javascript'
    },
    auth: {
      username: process.env.SWAGGER_USER,
      password: process.env.SWAGGER_PASSWORD
    }
  })
  .catch((reason) => {
    throw new Error('Something went wrong during API schema build process.')
  })
  .then(async (value) => {
    try {
      const spec = value.data
      const prependContent = `// @ts-nocheck\n/* eslint-disable */\n/* tslint:disable */\n`

      console.log(`🔧 Generating API to temp folder: ${tempOutputPath}`)

      // Clean temp folder
      fs.removeSync(tempOutputPath)
      fs.ensureDirSync(tempOutputPath)

      const { files } = await generateApi({
        name: outputFileName,
        output: tempOutputPath,
        spec,
        httpClientType: 'axios',
        templates: path.resolve(__dirname, './api-templates/'),
        generateRouteTypes: true,
        extractResponseError: false
      })

      console.log(`📋 Generated ${files.length} files:`)
      files.forEach((file, index) => {
        console.log(`  ${index + 1}. ${file.fileName}${file.fileExtension}`)
      })

      // Ensure destination folder exists
      fs.ensureDirSync(finalOutputPath)

      files.forEach((file) => {
        let intendedName = file.fileName === 'Api' ? 'LetterlyApi' : file.fileName
        const finalPath = path.join(finalOutputPath, `${intendedName}${file.fileExtension}`)

        if (intendedName.toLowerCase() === 'api' && file.fileExtension === '.ts') {
          console.log(`⏭️ Skipping overwrite of manual api.ts`)
          return
        }

        console.log(`✍️ Writing: ${finalPath}`)
        fs.outputFileSync(finalPath, prependContent + file.fileContent)
      })

      // Final checks
      const desiredApiFile = path.join(finalOutputPath, 'LetterlyApi.ts')
      const manualApiFile = path.join(finalOutputPath, 'api.ts')

      if (fs.existsSync(desiredApiFile)) {
        console.log(`✅ Success: LetterlyApi.ts exists`)
      } else {
        console.warn(`⚠️ Warning: LetterlyApi.ts not found!`)
      }

      if (fs.existsSync(manualApiFile)) {
        console.log(`📁 Manual api.ts file preserved (never modified)`)
      }

      // Optional: clean up temp
      fs.removeSync(tempOutputPath)
      console.log(`🧹 Cleaned up temp output folder`)
      console.log(`✅ API client generation completed!`)
    } catch (e) {
      console.error(new Error('Cannot generate swagger Ts file'))
      console.error(e.message)
      process.exit(1)
    }
  })

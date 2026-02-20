/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    'postcss-advanced-variables': {}, // add this
    'postcss-import': {},
    'tailwindcss/nesting': {},
    autoprefixer: {},
    tailwindcss: {}
  }
}

export default config

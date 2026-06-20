import type { Config } from 'prettier'
import type { PluginOptions } from 'prettier-plugin-tailwindcss'

type ConfigOptions = Config & PluginOptions

const config: ConfigOptions = {
  arrowParens: 'avoid',
  jsxSingleQuote: true,
  semi: false,
  singleQuote: true,
  plugins: ['prettier-plugin-organize-imports', 'prettier-plugin-tailwindcss'],
  tailwindStylesheet: './resources/css/app.css',
}

export default config

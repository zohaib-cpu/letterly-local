import { ConfigurationGlobalDto } from '@/services/LetterlyApi'
import { convertOrgColorsToStyleProps, DEFAULT_THEME } from '@/styles/theme'

export function ThemeBranding({ config }: { config?: ConfigurationGlobalDto }) {
  let styleVars = ''

  if (config?.colors) {
    const cssVars = convertOrgColorsToStyleProps(config.colors)
    styleVars = Object.entries(cssVars)
      .filter(([_, value]) => value)
      .map(([key, value]) => `--${key}: ${value};`)
      .join('\n')
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
        :root {
          ${Object.entries(DEFAULT_THEME)
            .map(([key, value]) => `--${key}: ${value};`)
            .join('\n')}
          ${styleVars}
        }
        ${config?.css || ''}
      `
      }}
    />
  )
}

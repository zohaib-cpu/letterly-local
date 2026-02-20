import { EditorConfig } from '../types'

export function mergeConfigs(
  baseConfig: EditorConfig,
  extendedConfig?: Partial<EditorConfig>
): EditorConfig {
  if (!extendedConfig) return baseConfig

  return {
    features: {
      ...baseConfig.features,
      ...extendedConfig.features
    }
  }
}

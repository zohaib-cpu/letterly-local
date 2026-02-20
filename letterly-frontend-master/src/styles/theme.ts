export const DEFAULT_THEME = {
  // Primary colors
  primary: '#c900a1',
  'primary-50': '#fae6f6',
  'primary-100': '#f4ccec',
  'primary-200': '#efb3e3',
  'primary-300': '#e999d9',
  'primary-400': '#df66c7',
  'primary-500': '#d94dbd',
  'primary-600': '#c900a1',
  'primary-700': '#b50091',
  'primary-800': '#a10081',
  'primary-900': '#500040',
  'primary-950': '#280020',

  // Secondary colors
  secondary: '#4a3aff',
  'secondary-50': '#edebff',
  'secondary-100': '#dbd8ff',
  'secondary-200': '#c9c4ff',
  'secondary-300': '#a59dff',
  'secondary-400': '#8075ff',
  'secondary-500': '#5c4eff',
  'secondary-600': '#4334e6',
  'secondary-700': '#3429b3',
  'secondary-800': '#1c2b5a',
  'secondary-900': '#0f1b41',
  'secondary-950': '#070619',

  // Grays
  white: '#ffffff',
  'gray-50': '#f9fafb',
  'gray-100': '#f3f4f6',
  'gray-200': '#e5e7eb',
  'gray-300': '#d1d5db',
  'gray-400': '#9ca3af',
  'gray-500': '#6b7280',
  'gray-600': '#4b5563',
  'gray-700': '#374151',
  'gray-800': '#1f2937',
  'gray-900': '#111827',
  'gray-950': '#030712',

  // Badge colors
  'published-bg': '#d5f4ec',
  'published-text': '#008767',
  'feedback-bg': '#feddff',
  'feedback-text': '#e02cb8',
  'draft-bg': '#ecedff',
  'draft-text': '#4b3aff',
  'due-soon-bg': '#ffe7e8',
  'due-soon-text': '#e1525c',
  'todo-bg': '#fcf4cd',
  'todo-text': '#f4af0e',
  'active-bg': '#CFF9E6',
  'active-text': '#427562',
  'inactive-bg': '#FCDAD9',
  'inactive-text': '#C85940',

  // Other UI elements
  sidebar: '#d6d9ff99',
  separator: '#e5e7eb80',
  avatar: '#f8e6e6',
  'avatar-50': '#d98c8e',
  'checkbox-active': '#007aff',
  pagination: '#030712',
  body: '#f4f2f880',

  // Other colors
  yellow: '#ffaa00',
  'yellow-light': '#fff9dd',
  'yellow-dark': '#b37903',
  green: '#10B981',
  'green-light': '#e6f6eb',
  'green-dark': '#057922',
  teal: '#059669',
  'teal-light': '#d5f4ec',
  'teal-dark': '#014434',
  pink: '#EC4899',
  'pink-light': '#feddff',
  'pink-dark': '#8c0847',
  orange: '#FF6B35',
  'orange-light': '#fff6ed',
  'orange-dark': '#812c07',
  purple: '#8B5CF6',
  'purple-light': '#ede7ff',
  'purple-dark': '#6f0e87',
  blue: '#3B82F6',
  'blue-light': '#e7f3ff',
  'blue-dark': '#024f97',

  // Assignment status badge colors
  'draft-1-bg': '#fef6ec',
  'draft-1-text': '#e4996a',
  'draft-2-bg': '#deebf7',
  'draft-2-text': '#0070c0',
  'feedback-1-bg': '#ffdcff',
  'feedback-1-text': '#bf6ba1',
  'feedback-2-bg': '#debdff',
  'feedback-2-text': '#7c3eaa',
  'completed-bg': '#d5f4ec',
  'completed-text': '#267f6e',
  red: '#ff091b',
  'red-light': '#ffdada',
  'red-dark': '#b00512',
  'violet-light': '#f0e9f7',

  // Gradient colors
  'gradient-main-start': '#ed39cb',
  'gradient-main-end': '#007bff',
  'gradient-primary-start': '#a02aa9',
  'gradient-primary-end': '#e753ca',
  'gradient-secondary-start': '#005fc4',
  'gradient-secondary-end': '#5bc7e3',
  'gradient-tertiary-start': '#ba4f02',
  'gradient-tertiary-end': '#f9a90e',

  // header banner
  'header-banner-orange-primary': '#F9A90E',
  'header-banner-orange-secondary': '#F9880E',
  'header-banner-blue-light': '#5BC7E3',
  'header-banner-blue-dark': '#0168D7',
  'header-banner-pink': '#C900A1',
  'header-banner-white-transparent': '#ffffff66',
  'header-banner-gradient1-start': '#C900A1',
  'header-banner-gradient1-end': '#F5A811',
  'header-banner-gradient2-start': '#3BB7DB',
  'header-banner-gradient2-end': '#574FDA',
  'header-banner-gradient3-start': '#0062D6',
  'header-banner-gradient3-end': '#0093DD'
}

export function camelToKebabCase(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

// Function to dynamically convert organization colors to CSS variables
export function convertOrgColorsToStyleProps(colors: any): Record<string, string> {
  if (!colors) return {}

  const cssVars: Record<string, string> = {}

  // Process all properties in the object
  Object.entries(colors).forEach(([key, value]) => {
    if (typeof value === 'string') {
      // Convert camelCase to kebab-case for CSS variables
      const cssVarName = camelToKebabCase(key)
      cssVars[cssVarName] = value
    }
  })

  return cssVars
}

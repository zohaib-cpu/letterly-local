import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import { DEFAULT_THEME } from './src/styles/theme'

const config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}'
  ],
  darkMode: ['class'],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    colors: {
      white: {
        DEFAULT: 'var(--white)'
      },
      gray: {
        50: 'var(--gray-50)',
        100: 'var(--gray-100)',
        200: 'var(--gray-200)',
        300: 'var(--gray-300)',
        400: 'var(--gray-400)',
        500: 'var(--gray-500)',
        600: 'var(--gray-600)',
        700: 'var(--gray-700)',
        800: 'var(--gray-800)',
        900: 'var(--gray-900)',
        950: 'var(--gray-950)'
      },
      primary: {
        DEFAULT: 'var(--primary)',
        50: 'var(--primary-50)',
        100: 'var(--primary-100)',
        200: 'var(--primary-200)',
        300: 'var(--primary-300)',
        400: 'var(--primary-400)',
        500: 'var(--primary-500)',
        600: 'var(--primary-600)',
        700: 'var(--primary-700)',
        800: 'var(--primary-800)',
        900: 'var(--primary-900)',
        950: 'var(--primary-950)'
      },
      secondary: {
        DEFAULT: 'var(--secondary)',
        50: 'var(--secondary-50)',
        100: 'var(--secondary-100)',
        200: 'var(--secondary-200)',
        300: 'var(--secondary-300)',
        400: 'var(--secondary-400)',
        500: 'var(--secondary-500)',
        600: 'var(--secondary-600)',
        700: 'var(--secondary-700)',
        800: 'var(--secondary-800)',
        900: 'var(--secondary-900)',
        950: 'var(--secondary-950)'
      },
      badge: {
        ['published-bg']: 'var(--published-bg)',
        ['published-text']: 'var(--published-text)',
        ['feedback-bg']: 'var(--feedback-bg)',
        ['feedback-text']: 'var(--feedback-text)',
        ['draft-bg']: 'var(--draft-bg)',
        ['draft-text']: 'var(--draft-text)',
        ['due-soon-bg']: 'var(--due-soon-bg)',
        ['due-soon-text']: 'var(--due-soon-text)',
        ['todo-bg']: 'var(--todo-bg)',
        ['todo-text']: 'var(--todo-text)',
        ['active-bg']: 'var(--active-bg)',
        ['active-text']: 'var(--active-text)',
        ['inactive-bg']: 'var(--inactive-bg)',
        ['inactive-text']: 'var(--inactive-text)'
      },
      others: {
        yellow: {
          DEFAULT: 'var(--yellow)',
          light: 'var(--yellow-light)',
          dark: 'var(--yellow-dark)'
        },
        green: {
          DEFAULT: 'var(--green)',
          light: 'var(--green-light)',
          dark: 'var(--green-dark)'
        },
        teal: {
          DEFAULT: 'var(--teal)',
          light: 'var(--teal-light)',
          dark: 'var(--teal-dark)'
        },
        pink: {
          DEFAULT: 'var(--pink)',
          light: 'var(--pink-light)',
          dark: 'var(--pink-dark)'
        },
        orange: {
          DEFAULT: 'var(--orange)',
          light: 'var(--orange-light)',
          dark: 'var(--orange-dark)'
        },
        purple: {
          DEFAULT: 'var(--purple)',
          light: 'var(--purple-light)',
          dark: 'var(--purple-dark)'
        },
        blue: {
          DEFAULT: 'var(--blue)',
          light: 'var(--blue-light)',
          dark: 'var(--blue-dark)'
        },
        red: {
          DEFAULT: 'var(--red)',
          light: 'var(--red-light)',
          dark: 'var(--red-dark)'
        },
        violet: {
          DEFAULT: 'var(--violet-light)'
        }
      },
      assignment: {
        'draft-1-bg': 'var(--draft-1-bg)',
        'draft-1-text': 'var(--draft-1-text)',
        'draft-2-bg': 'var(--draft-2-bg)',
        'draft-2-text': 'var(--draft-2-text)',
        'feedback-1-bg': 'var(--feedback-1-bg)',
        'feedback-1-text': 'var(--feedback-1-text)',
        'feedback-2-bg': 'var(--feedback-2-bg)',
        'feedback-2-text': 'var(--feedback-2-text)',
        'completed-bg': 'var(--completed-bg)',
        'completed-text': 'var(--completed-text)'
      },
      sidebar: {
        DEFAULT: 'var(--sidebar)'
      },
      separator: {
        DEFAULT: 'var(--separator)'
      },
      avatar: {
        DEFAULT: 'var(--avatar)',
        50: 'var(--avatar-50)'
      },
      checkbox: {
        active: 'var(--checkbox-active)'
      },
      pagination: {
        DEFAULT: 'var(--pagination)'
      },
      body: {
        DEFAULT: 'var(--body)'
      }
    },
    fontFamily: {
      lato: ['var(--font-work-sans']
    },
    fontSize: {
      '4xl': [
        '2.5rem',
        {
          lineHeight: '4rem',
          letterSpacing: '-0.02rem'
        }
      ],
      '3xl': [
        '1.875rem',
        {
          lineHeight: '2.25rem',
          letterSpacing: '-0.02rem'
        }
      ],
      '2xl': [
        '1.5rem',
        {
          lineHeight: '2rem',
          letterSpacing: '-0.02rem'
        }
      ],
      xl: [
        '1.25rem',
        {
          lineHeight: '1.75rem',
          letterSpacing: '-0.02rem'
        }
      ],
      lg: [
        '1.125rem',
        {
          lineHeight: '1.75rem',
          letterSpacing: '-0.02rem'
        }
      ],
      base: [
        '1rem',
        {
          lineHeight: '1.5rem',
          letterSpacing: '-0.02rem'
        }
      ],
      sm: [
        '0.875rem',
        {
          lineHeight: '1.25rem',
          letterSpacing: '-0.02rem'
        }
      ],
      xs: [
        '0.75rem',
        {
          lineHeight: '1rem',
          letterSpacing: '-0.02rem'
        }
      ]
    },
    extend: {
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' }
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' }
        }
      },
      backgroundImage: {
        'gradient-main':
          'linear-gradient(to right, var(--gradient-main-start), var(--gradient-main-end))',
        'gradient-primary':
          'linear-gradient(to right, var(--gradient-primary-start), var(--gradient-primary-end))',
        'gradient-secondary':
          'linear-gradient(to right, var(--gradient-secondary-start), var(--gradient-secondary-end))',
        'gradient-tertiary':
          'linear-gradient(to right, var(--gradient-tertiary-start), var(--gradient-tertiary-end))'
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem'
      }
    }
  },
  plugins: [
    require('tailwindcss-animate'),
    require('tailwind-scrollbar'),
    require('tailwind-scrollbar-hide'),
    plugin(function ({ addBase }) {
      const rootVars: Record<string, string> = {}

      Object.entries(DEFAULT_THEME).forEach(([key, value]) => {
        rootVars[`--${key}`] = value
      })

      addBase({
        ':root': rootVars
      })
    })
  ]
} satisfies Config

export default config

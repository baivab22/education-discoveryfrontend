/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/ui/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem'
      },
      screens: {
        '2xl': '1280px'
      }
    },
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        'ring-offset': 'hsl(var(--background))',
        clientBtn: 'hsl(var(--brand))',
        ink: 'hsl(var(--ink))',
        paper: 'hsl(var(--paper))',
        sand: 'hsl(var(--sand))',
        mist: 'hsl(var(--mist))',
        line: 'hsl(var(--line))',
        brand: {
          DEFAULT: 'hsl(var(--brand))',
          dark: 'hsl(var(--brand-dark))',
          soft: 'hsl(var(--brand-soft))',
          ink: 'hsl(var(--brand-ink))'
        },
        teal: 'hsl(var(--teal))',
        ochre: 'hsl(var(--ochre))',
        marigold: 'hsl(var(--marigold))',
        clay: 'hsl(var(--clay))',
        sky: 'hsl(var(--sky))',
        plum: 'hsl(var(--plum))'
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 1px)',
        sm: 'calc(var(--radius) - 2px)'
      },
      screens: {
        lp: '1325px',
        tb: '915px',
        'sm-d': '640px'
      },
      fontFamily: {
        sans: [
          'var(--font-dm-sans)',
          'DM Sans',
          'ui-sans-serif',
          'system-ui',
          'sans-serif'
        ],
        serif: [
          'var(--font-display)',
          'Bricolage Grotesque',
          'ui-sans-serif',
          'system-ui',
          'sans-serif'
        ],
        display: [
          'var(--font-display)',
          'Bricolage Grotesque',
          'ui-sans-serif',
          'system-ui',
          'sans-serif'
        ]
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.3rem' }],
        sm: ['0.9375rem', { lineHeight: '1.55rem' }],
        base: ['1rem', { lineHeight: '1.75rem' }],
        lg: ['1.125rem', { lineHeight: '1.8rem' }],
        xl: ['1.3125rem', { lineHeight: '1.85rem' }]
      },
      boxShadow: {
        card: '0 1px 2px rgba(12, 38, 44, 0.04), 0 12px 30px -20px rgba(12, 38, 44, 0.18)',
        lift: '0 26px 60px -28px rgba(12, 38, 44, 0.28)',
        panel: '0 40px 90px -40px rgba(12, 38, 44, 0.4)',
        glow: '0 18px 40px -18px hsl(var(--brand) / 0.55)'
      },
      maxWidth: {
        shell: '1280px',
        prose: '68ch'
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      },
      animation: {
        'featured-shimmer': 'featured-shimmer 1.5s infinite ease-in-out',
        'fade-up': 'fade-up 520ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 420ms ease-out both',
        marquee: 'marquee 34s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.6s ease-out infinite'
      },
      keyframes: {
        'featured-shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '80%, 100%': { transform: 'scale(1.6)', opacity: '0' }
        }
      },
      backgroundImage: {
        'featured-shimmer':
          'linear-gradient(90deg, #E8F2EF 25%, #D7E8E4 50%, #E8F2EF 75%)',
        'brand-sheen':
          'linear-gradient(120deg, hsl(var(--brand)) 0%, hsl(var(--brand-dark)) 60%, hsl(var(--teal)) 100%)',
        'warm-aura':
          'radial-gradient(circle at 15% 20%, hsl(var(--marigold) / 0.16), transparent 42%), radial-gradient(circle at 82% 8%, hsl(var(--brand) / 0.14), transparent 40%), radial-gradient(circle at 70% 90%, hsl(var(--sky) / 0.1), transparent 45%)',
        grid: 'linear-gradient(to right, hsl(var(--line) / 0.5) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--line) / 0.5) 1px, transparent 1px)'
      }
    }
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.no-scrollbar::-webkit-scrollbar': {
          display: 'none'
        },
        '.no-scrollbar': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none'
        }
      })
    },
    require('tailwind-scrollbar'),
    require('@tailwindcss/typography')
  ]
}

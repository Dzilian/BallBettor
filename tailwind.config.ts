import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          750: '#1e293b',
          850: '#0f172a',
          900: '#0f172a',
        },
        emerald: {
          450: '#52d9a8',
        },
      },
      backgroundColor: {
        'slate-750': '#1e293b',
        'slate-850': '#0f172a',
      },
    },
  },
  plugins: [],
};

export default config;

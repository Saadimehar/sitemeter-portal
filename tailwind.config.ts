import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts,mjs}'],
  theme: { extend: {} },
  plugins: []
};
export default config;

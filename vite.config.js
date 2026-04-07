import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src', // Vite теперь ищет index.html внутри src
  build: {
    outDir: '../dist', // Чтобы сборка не мусорила внутри src
  }
})
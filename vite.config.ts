import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carrega as variáveis de ambiente baseadas no modo, usando '.' para evitar erro de process.cwd()
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    define: {
      // Injeta a API Key de forma segura para o navegador
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  }
})
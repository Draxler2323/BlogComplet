import { defineConfig } from 'vite' 
import react from '@vitejs/plugin-react' 
export default defineConfig({
  plugins: [react()],
  css: {
    lightningcss: {
      // This tells LightningCSS to allow the old IE star hack syntax
      options: {
        errorRecovery: false
      }
    }
  }
})
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        plans: 'plans.html',
        plan_details: 'plan-details.html',
        checkout: 'checkout.html',
        siginin: 'signin.html',
        signup: 'signup.html',
        forgot_password: 'forgot-password.html',
        new_password: 'new-password.html',
      }
    }
  }
})
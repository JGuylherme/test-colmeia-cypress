import { defineConfig } from 'cypress'
import dotenv from 'dotenv'

dotenv.config()

export default defineConfig({
  e2e: {

    baseUrl: process.env.BASE_URL,

    supportFile: 'cypress/support/e2e.ts',

    setupNodeEvents(on, config) {
      return config
    }
  }
})
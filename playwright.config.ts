import { defineConfig, devices } from '@playwright/test';

/**
 * App pública de demo de Playwright — ideal para iterar con el MCP sin levantar backend.
 * Cambia baseURL cuando quieras apuntar a tu app en local (p. ej. http://127.0.0.1:3000).
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // Barra final: si usas page.goto('/') sin ella, '/' sustituye todo el path y acabas en 404 del dominio.
    baseURL: process.env.BASE_URL ?? 'https://demo.playwright.dev/todomvc/',
    trace: 'on-first-retry',
    ...devices['Desktop Chrome'],
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});

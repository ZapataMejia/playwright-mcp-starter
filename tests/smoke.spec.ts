import { test, expect } from '@playwright/test';

test.describe('TodoMVC demo (base para iterar con MCP)', () => {
  test('carga y permite añadir un ítem', async ({ page }) => {
    await page.goto('');
    const input = page.getByPlaceholder('What needs to be done?');
    await expect(input).toBeVisible();

    await input.fill('Prueba desde Playwright');
    await input.press('Enter');

    await expect(page.getByTestId('todo-item').filter({ hasText: 'Prueba desde Playwright' })).toBeVisible();
  });
});

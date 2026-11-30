import { expect, test } from '@playwright/test';

test('renders the case from the isolated backend', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Case layout' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rita Silva - Main Case' })).toBeVisible();
  await expect(page.getByLabel('Row 1')).toBeVisible();
});

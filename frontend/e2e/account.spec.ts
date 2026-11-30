import { expect, test } from '@playwright/test';

test('account pages are previews and unknown routes show 404', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('link', { name: 'Create an account' }).click();
  await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
  await page.getByLabel('EMAIL').fill('test@example.test');
  await page.getByLabel('PASSWORD', { exact: true }).fill('example-password');
  await page.getByLabel('CONFIRM PASSWORD').fill('different-password');
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByText('Passwords must match.')).toBeVisible();
  await page.getByLabel('CONFIRM PASSWORD').fill('example-password');
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByText('Account services are not connected. Nothing was submitted.')).toBeVisible();

  await page.goto('/page-that-does-not-exist');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to my case' })).toBeVisible();
});

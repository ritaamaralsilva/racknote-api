import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

test('submits a module for review and persists it once', async ({ page }) => {
  const container = process.env['E2E_DB_CONTAINER'];
  if (!container) throw new Error('E2E_DB_CONTAINER is required.');
  const brand = `E2E ${randomUUID()}`;
  const name = 'Test module';

  await page.goto('/modules/new');
  await page.getByLabel('MANUFACTURER').fill(brand);
  await page.getByLabel('MODEL NAME').fill(name);
  await page.getByRole('button', { name: 'Submit for review' }).click();
  await expect(page.getByRole('status')).toContainText(`${brand} ${name} was submitted for review.`);

  const count = execFileSync('docker', [
    'exec', container, 'psql', '-U', 'e2e', '-d', 'racknote_e2e', '-At', '-v', 'ON_ERROR_STOP=1',
    '-c', `SELECT count(*) FROM module_review_requests WHERE brand = '${brand}' AND name = '${name}' AND status = 'PENDING'`,
  ], { encoding: 'utf8' }).trim();
  expect(count).toBe('1');

  await page.getByLabel('MANUFACTURER').fill(brand.toLowerCase());
  await page.getByLabel('MODEL NAME').fill(name.toLowerCase());
  await page.getByRole('button', { name: 'Submit for review' }).click();
  await expect(page.getByRole('alert')).toContainText('already in the catalog or pending review');
});

import test, { expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Dashboard - slb OneSubsea/);
});

test('shows the dashboard and the initial empty equipment details state', async ({
  page,
}) => {
  await page.goto('/dashboard');

  await expect(
    page.getByRole('heading', { name: 'Production tree', level: 1 }),
  ).toBeVisible();
  await expect(page.getByText('Simulated data', { exact: true })).toBeVisible();
  await expect(page.getByRole('note')).toContainText('Illustrative dataset.');
  await expect(
    page.getByRole('heading', { name: 'Select equipment' }),
  ).toBeVisible();
  await expect(
    page.getByRole('group', { name: 'Diagram zoom controls' }),
  ).toBeVisible();
});

test('selects equipment and displays its details', async ({ page }) => {
  await page.goto('/dashboard');

  await page.getByRole('button', { name: 'PT-TREE, 286 psig' }).click();
  await expect(page.getByRole('heading', { name: 'PT-TREE' })).toBeVisible();
  await expect(
    page.getByText('Tree outlet pressure transmitter'),
  ).toBeVisible();
  const details = page.getByRole('complementary', {
    name: 'Selected equipment details',
  });
  await expect(details.getByText('286 psig', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'SWAB, closed valve' }).click();
  await expect(page.getByRole('heading', { name: 'SWAB' })).toBeVisible();
  await expect(page.getByText('This valve is read-only.')).toBeVisible();
  await expect(page.getByRole('switch', { name: 'SWAB valve' })).toHaveCount(0);
});

test('toggles a controllable valve and updates its displayed state', async ({
  page,
}) => {
  await page.goto('/dashboard');
  await page.getByRole('button', { name: 'PMV, open valve' }).click();

  const details = page.getByRole('complementary', {
    name: 'Selected equipment details',
  });
  const valveToggle = details.getByRole('switch', { name: 'Valve open' });
  await expect(page.getByRole('heading', { name: 'PMV' })).toBeVisible();
  await expect(valveToggle).toBeChecked();
  await valveToggle.click();

  await expect(page.locator('.equipment-card__state strong')).toHaveText(
    'closed',
  );
  await expect(
    page.getByRole('button', { name: 'PMV, closed valve' }),
  ).toBeVisible();
  await expect(valveToggle).not.toBeChecked();

  await valveToggle.click();
  await expect(page.locator('.equipment-card__state strong')).toHaveText(
    'open',
  );
  await expect(
    page.getByRole('button', { name: 'PMV, open valve' }),
  ).toBeVisible();
});

test('changes zoom and restores the default zoom', async ({ page }) => {
  await page.goto('/dashboard');

  const zoom = page.locator('.production-tree__zoom');
  await expect(zoom).toHaveText('100%');
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect(zoom).toHaveText('120%');
  await page.getByRole('button', { name: 'Zoom out' }).click();
  await expect(zoom).toHaveText('100%');
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(zoom).toHaveText('100%');
});

test('supports keyboard selection of diagram equipment', async ({ page }) => {
  await page.goto('/dashboard');

  const tree = page.getByRole('button', { name: 'TREE, Production tree' });
  await tree.focus();
  await page.keyboard.press('Enter');

  await expect(
    page.getByRole('heading', { name: 'TREE', exact: true }),
  ).toBeVisible();
  await expect(page.locator('.equipment-card__name')).toHaveText(
    'Production tree',
  );
});

import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/dealer-management-system',
  '/projects/supply-chain-logistics-platform',
  '/contact',
] as const;

test.describe('Gaurav Chaudhary portfolio smoke tests', () => {
  for (const route of ROUTES) {
    test(`renders ${route} cleanly with semantic landmarks and a single h1`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('main#main-content')).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();
      await expect(page.locator('h1')).toHaveCount(1);

      expect(consoleErrors).toEqual([]);
    });
  }

  test('navigates to featured project case studies', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('link', { name: 'Dealer Management System (DMS)' })
      .first()
      .click();
    await expect(page).toHaveURL(/\/projects\/dealer-management-system$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Dealer Management System',
    );
  });

  test('skills accordion toggles cleanly via keyboard/click', async ({ page }) => {
    await page.goto('/');
    const backendTrigger = page.getByRole('button', {
      name: /Backend & Frameworks/i,
    });
    await backendTrigger.scrollIntoViewIfNeeded();
    await backendTrigger.click();
    await expect(backendTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('Spring Boot').first()).toBeVisible();
  });

  test('contact form validates input client-side before submission', async ({
    page,
  }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(
      page.getByText('Please enter your name (at least 2 characters).'),
    ).toBeVisible();
    await expect(
      page.getByText('Please enter a valid email address.'),
    ).toBeVisible();
  });

  test('has no horizontal overflow at 320px and 375px mobile widths', async ({
    page,
  }) => {
    for (const width of [320, 375, 430]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(hasOverflow, `Horizontal overflow detected at ${width}px`).toBe(
        false,
      );
    }
  });

  test('remains usable with prefers-reduced-motion enabled', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('serves robots.txt, sitemap.xml, and llms.txt', async ({ request }) => {
    const [robots, sitemap, llms] = await Promise.all([
      request.get('/robots.txt'),
      request.get('/sitemap.xml'),
      request.get('/llms.txt'),
    ]);

    expect(robots.status()).toBe(200);
    expect(sitemap.status()).toBe(200);
    expect(llms.status()).toBe(200);
    expect(await sitemap.text()).toContain('dealer-management-system');
    expect(await llms.text()).toContain('Gaurav Chaudhary');
  });
});

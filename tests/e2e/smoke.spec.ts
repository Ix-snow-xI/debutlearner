import { expect, test } from '@playwright/test';

test.describe('Chess Lab smoke', () => {
  test('loads starter repertoires, supports keyboard shortcuts, lesson, drill, mistakes, and PWA manifest', async ({
    page,
    request,
  }) => {
    const cspErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error' && /content security policy|csp/i.test(msg.text())) {
        cspErrors.push(msg.text());
      }
    });

    const response = await page.goto('/');
    expect(response).not.toBeNull();
    const headers = response!.headers();
    expect(headers['content-security-policy']).toContain("script-src 'self' 'wasm-unsafe-eval'");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['referrer-policy']).toBe('no-referrer');
    expect(headers['permissions-policy']).toContain('camera=()');

    const cspMeta = await page
      .locator('meta[http-equiv="Content-Security-Policy"]')
      .getAttribute('content');
    expect(cspMeta).toContain("script-src 'self' 'wasm-unsafe-eval'");

    // 1. Starter repertoires seeded (starts in Lesson mode)
    await expect(page.getByRole('heading', { name: 'Chess Lab' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Italian Game', level: 2 })).toBeVisible();
    await expect(page.getByText('Sicilian Defense: Najdorf')).toBeVisible();

    // 2. Shortcuts modal opens with ? and closes with Escape
    await page.keyboard.press('?');
    await expect(page.getByRole('dialog', { name: 'Keyboard Shortcuts' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Keyboard Shortcuts' })).toBeHidden();

    // 3. Lesson mode keyboard stepping (ArrowRight -> E editor -> Escape -> Home)
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('e');
    await expect(page.getByRole('button', { name: /Save/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: /Save/i })).toBeHidden();
    await page.keyboard.press('Home');

    // 4. Drill mode renders board and H triggers hint
    await page.getByRole('button', { name: /Drill \(FSRS\)/i }).click();
    await expect(page.getByRole('button', { name: /Hint/i })).toBeVisible();
    await page.keyboard.press('h');
    await expect(page.getByRole('button', { name: /Hint/i })).toBeDisabled();

    // 5. Mistakes tab loads cleanly
    await page.getByRole('button', { name: /My Mistakes/i }).click();
    await expect(page.getByRole('heading', { name: 'Personal Mistake Loop' })).toBeVisible();

    // 6. PWA manifest served and valid
    const manifestRes = await request.get('/manifest.webmanifest');
    expect(manifestRes.ok()).toBeTruthy();
    const manifest = (await manifestRes.json()) as { name?: string; display?: string };
    expect(manifest.name).toBe('Chess Lab');
    expect(manifest.display).toBe('standalone');
    expect(cspErrors).toEqual([]);
  });
});

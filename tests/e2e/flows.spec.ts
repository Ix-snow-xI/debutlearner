import { expect, test, type Locator, type Page } from '@playwright/test';
import { Chess } from 'chess.js';

async function playBoardMove(
  page: Page,
  boardLocator: Locator,
  from: string,
  to: string,
  orientation: 'white' | 'black' = 'white',
): Promise<void> {
  const cgBoard = boardLocator.locator('cg-board').first();
  await cgBoard.waitFor({ state: 'visible' });
  await cgBoard.scrollIntoViewIfNeeded();
  // Let the async scroll event fire so Chessground clears cached board bounds before clicking.
  await page.evaluate(
    () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
  );
  const box = await cgBoard.boundingBox();
  if (!box) throw new Error('cg-board boundingBox not available');

  const coords = (sq: string) => {
    const file = sq.charCodeAt(0) - 'a'.charCodeAt(0);
    const rank = Number(sq[1]);
    const col = orientation === 'white' ? file : 7 - file;
    const row = orientation === 'white' ? 8 - rank : rank - 1;
    return {
      x: box.x + (col + 0.5) * (box.width / 8),
      y: box.y + (row + 0.5) * (box.height / 8),
    };
  };

  const p1 = coords(from);
  const p2 = coords(to);
  await page.mouse.click(p1.x, p1.y);
  await page.mouse.click(p2.x, p2.y);
}

test.describe('Chess Lab Milestone 0–3 E2E flows', () => {
  test('M0: Drill mode grading, FSRS overrides, mode persistence, and Backup/Restore', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Italian Game', level: 2 })).toBeVisible();
    await page.getByRole('button', { name: 'Try Drill' }).click();
    await expect(page.getByText('Your Turn — Move 1')).toBeVisible();

    const main = page.getByRole('main');

    // Wrong move snaps back and marks failed
    await playBoardMove(page, main, 'd2', 'd4', 'white');
    await expect(page.getByText("d4 isn't the line here — play e4")).toBeVisible();

    // Correct move after mistake -> Rated Again, Space continues
    await playBoardMove(page, main, 'e2', 'e4', 'white');
    await expect(page.getByText('Rated Again')).toBeVisible();
    await page.keyboard.press('Space');

    // Line-Walk auto-plays 1...e5 (~250ms) and prompts 2. Nf3
    await expect(page.getByText('Your Turn — Move 2')).toBeVisible({ timeout: 5000 });
    await playBoardMove(page, main, 'g1', 'f3', 'white');
    await expect(page.getByText('Rated Good')).toBeVisible();

    // Use Easy (4) override
    await page.keyboard.press('4');
    await expect(page.getByText('Session reviews completed')).toBeVisible();
    await expect(page.locator('aside').getByText('1d')).toBeVisible();
    await expect(main.locator('text=Session reviews completed').locator('..')).toContainText('2');

    // Toggle Line-Walk -> Flashcard Jump without losing session count, and persist across reload
    await page.getByRole('button', { name: 'Flashcard Jump' }).click();
    await expect(main.locator('text=Session reviews completed').locator('..')).toContainText('2');
    await page.reload();
    await page.getByRole('button', { name: /Drill \(FSRS\)/i }).click();
    await expect(page.getByRole('button', { name: 'Flashcard Jump' })).toHaveClass(
      /text-emerald-400/,
    );

    // JSON Backup & Restore (with stale selectedId recovery)
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Backup' }).click();
    const download = await downloadPromise;
    const backupPath = await download.path();
    expect(backupPath).toBeTruthy();

    // Import an extra opening so selectedId points to a repertoire absent from the backup
    await page.getByRole('button', { name: /Import PGN/i }).click();
    const dialog = page.getByRole('dialog', { name: 'Import Opening PGN' });
    await dialog.getByPlaceholder('e.g. Caro-Kann Defense').fill('Temporary Extra');
    await dialog.locator('textarea').fill('1. c4 e5 2. Nc3');
    await dialog.getByRole('button', { name: 'Import Opening' }).click();
    await expect(dialog).toBeHidden();
    const extraInSidebar = page.locator('aside').getByText('Temporary Extra');
    await expect(extraInSidebar).toBeVisible();
    await extraInSidebar.click();
    await expect(page.getByRole('heading', { name: 'Temporary Extra', level: 2 })).toBeVisible();

    // Restore backup -> Temporary Extra disappears and selectedId recovers cleanly (not stuck loading)
    await page.locator('input[type="file"][accept=".json"]').setInputFiles(backupPath!);
    await expect(page.getByText('Backup restored successfully.')).toBeVisible();
    await expect(extraInSidebar).toBeHidden();
    await expect(page.getByText('Loading openings...')).toBeHidden();
    await expect(
      page.getByRole('heading', { name: /Sicilian Defense: Najdorf|Italian Game/, level: 2 }),
    ).toBeVisible();
  });

  test('M1: Lesson stepping, Check Question, In-app Note/Arrow/Highlight/Exercise Editor & reload persistence', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Italian Game', level: 2 })).toBeVisible();

    // Step through 1. e4, 1... e5, 2. Nf3, 2... Nc6, 3. Bc4
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(page.getByText('Quick Check')).toBeVisible();
    await expect(
      page.getByText('Which square does 3. Bc4 target immediately in the Italian Game?'),
    ).toBeVisible();

    await page
      .getByRole('button', {
        name: /The f7 pawn, which is defended only by Black’s king/i,
      })
      .click();
    await expect(page.getByText(/3\. Bc4 aims straight at f7/i)).toBeVisible();

    // Go back to 1. e4 via Home -> ArrowRight and test full in-app editor
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('e');

    await page.locator('textarea').first().fill('E2E updated e4 explanation.');
    await page.getByLabel('Arrow from square').fill('e2');
    await page.getByLabel('Arrow to square').fill('e5');
    await page.getByLabel('Arrow color').selectOption('blue');
    await page.getByRole('button', { name: 'Add Arrow' }).click();
    await expect(page.getByText(/blue\s*e2→e5/i)).toBeVisible();

    await page.getByLabel('Highlight square').fill('d4');
    await page.getByLabel('Highlight color').selectOption('yellow');
    await page.getByRole('button', { name: 'Add Highlight' }).click();
    await expect(page.getByText(/yellow\s*d4/i)).toBeVisible();

    await page
      .getByPlaceholder('Question prompt (leave blank to remove)')
      .fill('Why open with 1. e4?');
    await page
      .getByPlaceholder('One answer choice per line (min 2)')
      .fill('Control the center\nGive away a pawn');
    await page.getByRole('button', { name: /Choice 1:/i }).click();
    await page
      .getByPlaceholder('Explanation shown after answering')
      .fill('1. e4 claims central space immediately.');

    await page.getByRole('button', { name: 'Save Changes' }).click();
    await expect(page.getByText('E2E updated e4 explanation.')).toBeVisible();
    await expect(page.getByText('Why open with 1. e4?')).toBeVisible();

    // Reload and verify persistence
    await page.reload();
    await page.locator('aside').getByText('Italian Game').click();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByText('E2E updated e4 explanation.')).toBeVisible();
    await expect(page.getByText('Why open with 1. e4?')).toBeVisible();
    await page.keyboard.press('e');
    await expect(page.getByText(/blue\s*e2→e5/i)).toBeVisible();
    await expect(page.getByText(/yellow\s*d4/i)).toBeVisible();
  });

  test('M1: Import PGN Conflict Resolution UI and Lichess Study URL fetch', async ({ page }) => {
    await page.goto('/');

    // 1. Conflict resolution UI
    await page.getByRole('button', { name: /Import PGN/i }).click();
    const dialog = page.getByRole('dialog', { name: 'Import Opening PGN' });
    await expect(dialog).toBeVisible();

    await dialog.getByPlaceholder('e.g. Caro-Kann Defense').fill('Conflict Pruning Test');
    await dialog
      .locator('textarea')
      .fill('1. e4 e5 2. Nf3 Nc6 3. Bb5 (3. Bc4 Bc5 4. c3) 3... a6 4. Ba4');
    await dialog.getByRole('button', { name: 'Import Opening' }).click();

    await expect(dialog.getByText('Repertoire Conflicts (1)')).toBeVisible();
    await dialog.locator('input[type="radio"][value="f1c4"]').check();
    await dialog.getByRole('button', { name: 'Keep Selected & Prune Others' }).click();

    await expect(dialog).toBeHidden();
    await page.locator('aside').getByText('Conflict Pruning Test').click();
    await expect(page.getByRole('heading', { name: 'Conflict Pruning Test', level: 2 })).toBeVisible();

    // Verify Bb5 was pruned and Bc4 remained
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(page.getByRole('button', { name: 'Bc4' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Bb5' })).toBeHidden();

    // 2. Lichess Study URL fetch (mocked API route)
    await page.route('**/api/study/test1234.pgn', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/x-chess-pgn',
        body: [
          '[StudyName "Queen Gambit Study"]',
          '[Event "Chapter 1: QGD"]',
          '',
          '1. d4 d5 2. c4 e6 *',
          '',
          '[StudyName "Queen Gambit Study"]',
          '[Event "Chapter 2: Slav"]',
          '',
          '1. d4 d5 2. c4 c6 *',
        ].join('\n'),
      });
    });

    await page.getByRole('button', { name: /Import PGN/i }).click();
    await expect(dialog).toBeVisible();
    await dialog
      .getByPlaceholder('https://lichess.org/study/abcdefgh or study ID')
      .fill('https://lichess.org/study/test1234');
    await dialog.getByRole('button', { name: 'Fetch Study' }).click();

    await expect(dialog.getByPlaceholder('e.g. Caro-Kann Defense')).toHaveValue(
      'Queen Gambit Study',
    );
    await dialog.getByRole('button', { name: 'Import Opening' }).click();

    await expect(dialog).toBeHidden();
    await page.locator('aside').getByText('Queen Gambit Study').click();
    await expect(page.getByRole('heading', { name: 'Queen Gambit Study', level: 2 })).toBeVisible();
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(page.getByText('Choose Continuation')).toBeVisible();
    await expect(page.getByRole('button', { name: /e6/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /c6/i })).toBeVisible();
  });

  test('M2: Real Stockfish WASM scan on pasted blunder game, offline drill, practice & delete', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /My Mistakes/i }).click();
    await expect(page.getByRole('heading', { name: 'Personal Mistake Loop' })).toBeVisible();

    await page.getByRole('button', { name: /Or paste a single game PGN/i }).click();
    await page
      .getByPlaceholder('Paste full game PGN here...')
      .fill('1. d4 d5 2. e4 dxe4 3. Qh5 Nf6 4. Qxf7+');
    await page.getByRole('button', { name: 'Scan Pasted Game' }).click();

    await expect(page.getByRole('button', { name: 'Drill Mistakes Now' })).toBeVisible({
      timeout: 25_000,
    });
    await page.getByRole('button', { name: 'Drill Mistakes Now' }).click();

    await expect(page.getByText(/Saved Mistake Cards \(1\)/)).toBeVisible();

    const main = page.getByRole('main');

    // Play wrong move first to verify snap-back + best-move prompt
    await playBoardMove(page, main, 'a2', 'a3', 'white');
    const wrongBanner = page.getByText(/a3 isn't strong enough here — try /);
    await expect(wrongBanner).toBeVisible();
    const wrongText = (await wrongBanner.textContent()) ?? '';
    const bestSan = wrongText.replace(/^.*— try\s+/, '').replace(/\.$/, '').trim();

    // Compute exact squares for Stockfish's best move before 4. Qxf7+
    const chess = new Chess('rnbqkb1r/ppp2ppp/5n2/7Q/3Pp3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4');
    const mv = chess.move(bestSan);
    expect(mv).not.toBeNull();

    await playBoardMove(page, main, mv!.from, mv!.to, 'white');
    await expect(page.getByText('Rated Again')).toBeVisible();
    await page.keyboard.press('Space');
    await expect(page.getByText('Rated Again')).toBeHidden();

    // 'Again' stays in active queue (2m learn-ahead); play the best move cleanly -> Rated Good
    await playBoardMove(page, main, mv!.from, mv!.to, 'white');
    await expect(page.getByText('Rated Good')).toBeVisible();
    await page.keyboard.press('Space');

    await expect(page.getByText('All Mistake Cards Reviewed!')).toBeVisible();
    await expect(page.getByText(/Saved Mistake Cards \(1\)/)).toBeVisible();

    // Early practice of non-due saved mistake card + H hint shortcut, then delete
    await page.getByRole('button', { name: 'Practice' }).click();
    await expect(page.getByRole('button', { name: 'Remove Card' })).toBeVisible();
    await page.keyboard.press('h');
    await expect(page.getByText(/^Hint: try /)).toBeVisible();
    await page.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(page.getByText('No Mistake Cards Yet')).toBeVisible();
  });

  test('M3: Keyboard shortcuts (M, ?, Esc) and PWA offline Service Worker reload', async ({
    page,
    context,
  }) => {
    await page.goto('/');

    // M toggles sound mute button label
    const muteBtn = page.getByRole('button', { name: 'Mute sounds' });
    await expect(muteBtn).toBeVisible();
    await page.keyboard.press('m');
    await expect(page.getByRole('button', { name: 'Unmute sounds' })).toBeVisible();

    // ? opens Shortcuts modal, Esc closes it
    await page.keyboard.press('?');
    await expect(page.getByRole('dialog', { name: 'Keyboard Shortcuts' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Keyboard Shortcuts' })).toBeHidden();

    // Wait for SW registration & activation
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    const hasController = await page.evaluate(() => Boolean(navigator.serviceWorker.controller));
    if (!hasController) {
      await page.reload();
      await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
      });
    }
    expect(await page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

    // Go offline, verify Offline badge, reload offline from SW cache
    await context.setOffline(true);
    await expect(page.locator('aside').getByText('Offline', { exact: true })).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Chess Lab' })).toBeVisible();
    await expect(page.locator('aside').getByText('Italian Game')).toBeVisible();
    await expect(page.locator('aside').getByText('Offline', { exact: true })).toBeVisible();

    await context.setOffline(false);
  });

  test('Opening Library modal: filter, search, add, open, and remove repertoire openings', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('aside').getByText('Italian Game')).toBeVisible();
    await expect(page.locator('aside').getByText('Sicilian Defense: Najdorf')).toBeVisible();

    // Open Opening Library modal from sidebar
    await page.locator('aside').getByRole('button', { name: 'Library' }).click();
    const dialog = page.getByRole('dialog', { name: 'Opening Library' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/2 of 50 in repertoire/)).toBeVisible();

    // Filter by Side = Black and Category = 1.d4
    await dialog.getByRole('button', { name: 'Black', exact: true }).click();
    await dialog.getByRole('button', { name: '1.d4', exact: true }).click();
    await expect(dialog.getByRole('heading', { name: /King's Indian Defense/i })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: /Italian Game/i })).toBeHidden();

    // Reset filters to All (first All = Side, second All = Category)
    const allButtons = dialog.getByRole('button', { name: 'All', exact: true });
    await allButtons.nth(0).click();
    await allButtons.nth(1).click();

    // Multi-select tag filter pills + Clear tags
    await dialog.getByRole('button', { name: 'Gambit', exact: true }).click();
    await expect(dialog.getByRole('heading', { name: /King's Gambit/i })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'London System', exact: true })).toBeHidden();
    await dialog.getByRole('button', { name: 'Clear tags' }).click();
    await expect(dialog.getByRole('heading', { name: 'London System', exact: true })).toBeVisible();

    // Search by ECO code for Spanish Opening
    const searchInput = dialog.getByPlaceholder(/Search openings, ECO codes/i);
    await searchInput.fill('C60-C99');
    await expect(dialog.getByRole('heading', { name: 'Spanish Opening (Ruy Lopez)' })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'French Defense' })).toBeHidden();

    // Add Spanish Opening via filtered Add All (1) button
    await dialog.getByRole('button', { name: 'Add All (1)' }).click();
    await expect(dialog.getByText(/3 of 50 in repertoire/)).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.locator('aside').getByText('Spanish Opening (Ruy Lopez)')).toBeVisible();

    // Sync button refreshes catalog opening while preserving progress
    await dialog.getByRole('button', { name: 'Sync', exact: true }).click();
    await expect(dialog.getByRole('button', { name: 'Synced', exact: true })).toBeVisible();

    // Remove Spanish Opening from repertoire
    await dialog.getByRole('button', { name: 'Remove' }).click();
    await expect(dialog.getByText(/2 of 50 in repertoire/)).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Add to Repertoire' })).toBeVisible();
    await expect(page.locator('aside').getByText('Spanish Opening (Ruy Lopez)')).toBeHidden();

    // Re-add and click Open to jump straight to Spanish Opening
    await dialog.getByRole('button', { name: 'Add to Repertoire' }).click();
    await expect(dialog.getByText(/3 of 50 in repertoire/)).toBeVisible();
    await dialog.locator('button:not([aria-pressed])', { hasText: /^Open$/ }).click();
    await expect(dialog).toBeHidden();
    await expect(
      page.getByRole('heading', { name: 'Spanish Opening (Ruy Lopez)', level: 2 }),
    ).toBeVisible();

    // Escape closes the Opening Library modal
    await page.locator('aside').getByRole('button', { name: 'Library' }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('Puzzles: solve starter puzzle, verify progress increments, and import valid JSON pack', async ({
    page,
  }) => {
    await page.goto('/');

    // Open Puzzles tab from sidebar
    await page.locator('aside').getByRole('button', { name: /Puzzles/i }).click();
    await expect(page.getByRole('heading', { name: 'Puzzles', level: 2 })).toBeVisible();

    const main = page.getByRole('main');
    const progressLocator = main
      .locator('span.font-mono', { hasText: /^\d+\/\d+ \(\d+%\)$/ })
      .first();
    await expect(progressLocator).toHaveText(/^0\/\d+ \(0%\)$/);
    await expect(main.getByText(/#1 · Chapter 1: Mate in 2/)).toBeVisible();

    // Solve starter puzzle #1 (Morphy's Opera Game: 1. Qb8+ Nxb8 2. Rd8#)
    await playBoardMove(page, main, 'b3', 'b8', 'white');
    await expect(main.getByText('Move 2 of 2')).toBeVisible({ timeout: 5000 });
    await playBoardMove(page, main, 'd1', 'd8', 'white');
    await expect(main.getByText('Solved!')).toBeVisible();

    // Advance to commit solve and verify progress increments
    await main.getByRole('button', { name: /Next Puzzle/i }).click();
    await expect(progressLocator).toHaveText(/^1\/\d+ \(\d+%\)$/);
    await expect(main.getByText(/#2 · Chapter 1: Mate in 2/)).toBeVisible();

    // Import a valid custom JSON puzzle pack
    const customPack = {
      version: 1,
      id: 'e2e-custom-pack',
      title: 'E2E Custom Tactics',
      chapters: ['Chapter 1: Back Rank'],
      puzzles: [
        {
          id: 'e2e-p1',
          number: 1,
          chapter: 'Chapter 1: Back Rank',
          fen: '6k1/5ppp/8/8/8/8/5Q2/4R1K1 w - - 0 1',
          prompt: 'White to move — deliver back-rank mate.',
          moves: [{ san: 'Re8#', uci: 'e1e8' }],
          explanation: 'Re8# exploits the trapped king behind its own pawns.',
          themes: ['mate-in-1', 'back-rank'],
        },
      ],
    };

    await main.locator('input[type="file"][accept=".json"]').setInputFiles({
      name: 'e2e-custom-pack.json',
      mimeType: 'application/json',
      buffer: Reflect.get(globalThis, 'Buffer').from(JSON.stringify(customPack), 'utf-8'),
    });

    await expect(
      main.getByText('Imported "E2E Custom Tactics" (1 puzzles).'),
    ).toBeVisible();
    await expect(page.getByLabel('Puzzle pack')).toHaveValue('e2e-custom-pack');
    await expect(progressLocator).toHaveText('0/1 (0%)');
    await expect(
      main.getByText(/#1 · Chapter 1: Back Rank · White to move — deliver back-rank mate\./),
    ).toBeVisible();
  });
});

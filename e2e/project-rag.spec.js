const { test, expect } = require('@playwright/test');
const path = require('path');

const FIXTURE_PATH = path.join(__dirname, 'fixtures', 'doc_a1.txt');
const PROJECT_NAME = `QA-Auto-${Date.now()}`;

test.describe('Herbie AI Project RAG Workflow', () => {
  test.afterEach(async ({ page }) => {
    // Cleanup: delete PROJECT_NAME via UI or API so runs remain repeatable
    // [Insert actual delete selector/endpoint here]
  });

  test('create project, upload doc, ask fact, verify answer and citation', async ({ page }) => {
    await page.goto('/');
    // [Ensure logged in via storageState or login steps]

    // 1. Create Project (update selectors to match live DOM)
    await page.getByRole('link', { name: /projects/i }).click();
    await page.getByRole('button', { name: /new project|create/i }).click();
    await page.getByPlaceholder(/project name/i).fill(PROJECT_NAME);
    await page.getByRole('button', { name: /save|create/i }).click();
    await expect(page.getByText(PROJECT_NAME)).toBeVisible();

    // 2. Upload short synthetic document
    await page.getByText(PROJECT_NAME).click();
    await page.setInputFiles('input[type="file"]', FIXTURE_PATH);
    await expect(page.getByText('doc_a1.txt')).toBeVisible();

    // 3. Ask a question about the known fact
    const chatInput = page.getByPlaceholder(/message herbie/i);
    await chatInput.fill('What is the override key for Project Alpha?');
    await chatInput.press('Enter');

    // 4. Verify reply against document (regex handles variable AI wording)
    const assistantMessage = page.locator('[data-role="assistant"]').last();
    await expect(assistantMessage).toContainText(/kestrel-742/i, { timeout: 30000 });

    // 5. Verify citation points to the correct source
    await expect(assistantMessage.getByText(/doc_a1\.txt/i)).toBeVisible();
  });
});

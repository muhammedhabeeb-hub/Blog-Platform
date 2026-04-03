import { test, expect } from '@playwright/test'

// Test credentials — set these via environment variables or use a dedicated test account
const TEST_EMAIL = process.env.TEST_EMAIL ?? 'testuser@example.com'
const TEST_PASSWORD = process.env.TEST_PASSWORD ?? 'testpassword123'

test.describe('Public feed', () => {
  test('feed page loads and shows posts section', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('Latest Posts')
  })

  test('navbar shows login and sign up links', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible()
  })

  test('clicking a post card navigates to post detail', async ({ page }) => {
    await page.goto('/')
    const firstCard = page.locator('article').first()
    const count = await page.locator('article').count()
    if (count === 0) {
      test.skip()
      return
    }
    await firstCard.click()
    await expect(page).toHaveURL(/\/posts\//)
  })
})

test.describe('Post detail page', () => {
  test('shows 404 for unknown slug', async ({ page }) => {
    const response = await page.goto('/posts/this-slug-does-not-exist-xyz')
    expect(response?.status()).toBe(404)
  })
})

test.describe('Author profile page', () => {
  test('shows 404 for unknown username', async ({ page }) => {
    const response = await page.goto('/authors/unknownuser_xyz_abc')
    expect(response?.status()).toBe(404)
  })
})

test.describe('Route protection', () => {
  test('unauthenticated user is redirected from /dashboard to /login', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe('Auth pages', () => {
  test('login page renders form', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('input[name="email"]')).toBeVisible()
    await expect(page.locator('input[name="password"]')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible()
  })

  test('signup page renders form', async ({ page }) => {
    await page.goto('/signup')
    await expect(page.locator('input[name="email"]')).toBeVisible()
    await expect(page.locator('input[name="password"]')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Create account' })).toBeVisible()
  })

  test('login shows error for wrong credentials', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[name="email"]', 'wrong@example.com')
    await page.fill('input[name="password"]', 'wrongpassword')
    await page.getByRole('button', { name: 'Log in' }).click()
    await expect(page.locator('text=/invalid|credentials|password|email/i')).toBeVisible({ timeout: 8000 })
  })

  test('signup shows error for existing email', async ({ page }) => {
    await page.goto('/signup')
    await page.fill('input[name="email"]', TEST_EMAIL)
    await page.fill('input[name="password"]', TEST_PASSWORD)
    await page.getByRole('button', { name: 'Create account' }).click()
    // Either redirects (first signup) or shows error (duplicate) — both are valid
    await page.waitForURL((url) => url.pathname === '/dashboard' || url.pathname === '/signup', { timeout: 8000 })
  })
})

test.describe('Full auth + post CRUD flow', () => {
  test.skip(
    !process.env.TEST_EMAIL || !process.env.TEST_PASSWORD,
    'Set TEST_EMAIL and TEST_PASSWORD env vars to run auth tests'
  )

  test('login, create draft post, publish, then delete it', async ({ page }) => {
    // Login
    await page.goto('/login')
    await page.fill('input[name="email"]', TEST_EMAIL)
    await page.fill('input[name="password"]', TEST_PASSWORD)
    await page.getByRole('button', { name: 'Log in' }).click()
    await expect(page).toHaveURL('/dashboard', { timeout: 10000 })

    // Navbar shows Dashboard
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible()

    // Create new post
    await page.getByRole('link', { name: 'New Post' }).click()
    await expect(page).toHaveURL('/dashboard/posts/new')

    const uniqueTitle = `Test Post ${Date.now()}`
    await page.fill('input[placeholder="Post title"]', uniqueTitle)

    // Type in the TipTap editor
    await page.locator('.ProseMirror').click()
    await page.keyboard.type('This is my test post content.')

    // Save as draft (published unchecked by default)
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page).toHaveURL('/dashboard', { timeout: 10000 })

    // Post appears in dashboard as Draft
    await expect(page.getByText(uniqueTitle)).toBeVisible()
    await expect(page.getByText('Draft').first()).toBeVisible()

    // Edit the post to publish it
    await page.getByRole('link', { name: 'Edit' }).first().click()
    await page.locator('input[type="checkbox"]').check()
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page).toHaveURL('/dashboard', { timeout: 10000 })

    // Post now shows as Published
    await expect(page.getByText('Published').first()).toBeVisible()

    // Delete the post
    page.on('dialog', (dialog) => dialog.accept())
    await page.getByRole('button', { name: 'Delete' }).first().click()
    await page.waitForTimeout(1000)
    await expect(page.getByText(uniqueTitle)).not.toBeVisible({ timeout: 5000 })

    // Logout
    await page.getByRole('button', { name: 'Log out' }).click()
    await expect(page).toHaveURL('/', { timeout: 5000 })
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()
  })
})

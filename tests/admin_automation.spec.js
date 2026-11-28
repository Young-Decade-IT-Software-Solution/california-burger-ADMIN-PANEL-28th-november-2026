import { test, expect } from '@playwright/test';

test.describe('The California Burger - React Admin Panel Full Automation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('1. Admin Portal Header & Brand Identity', async ({ page }) => {
    await expect(page.locator('aside')).toContainText('THE CALIFORNIA BURGER');
    await expect(page.locator('aside')).toContainText('Saudi Arabia Portal (KSA)');
    await expect(page.locator('aside')).toContainText('Super Admin');
  });

  test('2. Dashboard Loading & Financial Metrics in SAR', async ({ page }) => {
    await page.locator('aside button:has-text("Dashboard")').click();
    await expect(page.locator('main').locator('text=The California Burger — Saudi Arabia Multi-Branch Network').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Total Net Revenue').first()).toBeVisible();
    await expect(page.locator('main').locator('text=ZATCA 15% VAT Collected').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Delivery Orders').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Live Waitlist Guests').first()).toBeVisible();
  });

  test('3. Product Menu Module & Burger Listings', async ({ page }) => {
    await page.locator('aside button:has-text("Product Menu")').click();
    await expect(page.locator('main').locator('text=Product Menu Management').first()).toBeVisible();
    await expect(page.locator('main').locator('text=The Cali Classic Double Smashed').first()).toBeVisible();
    await expect(page.locator('main').locator('text=38 SAR').first()).toBeVisible();
  });

  test('4. Branch Locations & Operating Hours', async ({ page }) => {
    await page.locator('aside button:has-text("Branch Locations")').click();
    await expect(page.locator('main').locator('text=Al Olaya Branch - Riyadh').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Hittin Boulevard - Riyadh').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Al Rawdah - Jeddah').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Corniche - Al Khobar').first()).toBeVisible();
  });

  test('5. Digital Waitlist Live Operations', async ({ page }) => {
    await page.locator('aside button:has-text("Digital Waitlist")').click();
    await expect(page.locator('main').locator('text=Digital Waitlist with Live Updates').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Live Queue Connected (Socket.IO)').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Ticket').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Guest Name').first()).toBeVisible();
  });

  test('6. Customer Complaints Triage & Resolution', async ({ page }) => {
    await page.locator('aside button:has-text("Customer Complaints")').click();
    await expect(page.locator('main').locator('text=CMP-104921').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Delivery driver was delayed').first()).toBeVisible();
  });

  test('7. Google Reviews Branch Destinations', async ({ page }) => {
    await page.locator('aside button:has-text("Google Review Links")').click();
    await expect(page.locator('main').locator('text=Al Olaya Branch - Riyadh').first()).toBeVisible();
    await expect(page.locator('main').locator('text=california-burger-olaya/review').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Test Link').first()).toBeVisible();
  });

  test('8. Delivery Orders & 15% VAT Tracking', async ({ page }) => {
    await page.locator('aside button:has-text("Delivery Orders")').click();
    await expect(page.locator('main').locator('text=Delivery Orders Management').first()).toBeVisible();
    await expect(page.locator('main').locator('text=TCB-892101').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Fahad Al-Otaibi').first()).toBeVisible();
  });

  test('9. Customer Accounts & Loyalty Tier Management', async ({ page }) => {
    await page.locator('aside button:has-text("Customer Accounts")').click();
    await expect(page.locator('main').locator('text=Customer Accounts & Profiles').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Customer Name').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Loyalty Tier').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Fahad Al-Otaibi').first()).toBeVisible();
  });

  test('10. Loyalty Rewards Management & Add Modal', async ({ page }) => {
    await page.locator('aside button:has-text("Loyalty & Rewards")').click();
    await expect(page.locator('main').locator('text=Loyalty Points and Rewards Catalogue').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Free Animal-Style Loaded Fries').first()).toBeVisible();

    // Verify Add Reward Modal opens and closes
    const addBtn = page.locator('main button:has-text("Add Reward")');
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    await expect(page.locator('text=Create New Loyalty Reward').first()).toBeVisible();
    await page.click('button:has-text("Cancel")');
    await expect(page.locator('text=Create New Loyalty Reward')).not.toBeVisible();
  });

  test('11. Merchandise Store Catalogue & Stock', async ({ page }) => {
    await page.locator('aside button:has-text("Merchandise Store")').click();
    await expect(page.locator('main').locator('text=Official Merchandise Store').first()).toBeVisible();
    await expect(page.locator('main').locator('text=California Burger Vintage Heavyweight Hoodie').first()).toBeVisible();
  });

  test('12. Interactive Games Configuration & Rules Editor', async ({ page }) => {
    await page.locator('aside button:has-text("Interactive Games")').click();
    await expect(page.locator('main').locator('text=Interactive Games While Waiting').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Burger Stack Challenge').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Minimum Score to Win:').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Daily Anti-Exploit Limit:').first()).toBeVisible();
  });

  test('13. Vouchers & Promotional Discounts', async ({ page }) => {
    await page.locator('aside button:has-text("Vouchers & Offers")').click();
    await expect(page.locator('main').locator('text=Vouchers & Promo Offers').first()).toBeVisible();
    await expect(page.locator('main').locator('text=CALI15').first()).toBeVisible();
  });

  test('14. Push Notifications Dispatcher', async ({ page }) => {
    await page.locator('aside button:has-text("Push Notifications")').click();
    await expect(page.locator('main').locator('text=Push Notifications').first()).toBeVisible();
  });

  test('15. Bilingual Content (English / Arabic) Audit', async ({ page }) => {
    await page.locator('aside button:has-text("Bilingual Content (EN/AR)")').click();
    await expect(page.locator('main').locator('text=Bilingual').first()).toBeVisible();
  });

  test('16. Reports & ZATCA Tax Compliance', async ({ page }) => {
    await page.locator('aside button:has-text("Reports & ZATCA Tax")').click();
    await expect(page.locator('main').locator('text=Reports').first()).toBeVisible();
  });

  test('17. Admin Roles & Staff Permissions Management', async ({ page }) => {
    await page.locator('aside button:has-text("Admin Roles & Staff")').click();
    await expect(page.locator('main').locator('text=Admin Roles & Permissions').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Super Administrator').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Branch Manager').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Authorized Team Members').first()).toBeVisible();
  });

  test('18. Application Settings & Legal Saudi Identity', async ({ page }) => {
    await page.locator('aside button:has-text("Application Settings")').click();
    await expect(page.locator('main').locator('text=Application Settings (Saudi Arabia)').first()).toBeVisible();
    await expect(page.locator('main').locator('text=Company Legal Name (English)').first()).toBeVisible();
    await expect(page.locator('main input[value="The California Burger LLC"]').first()).toBeVisible();
  });
});

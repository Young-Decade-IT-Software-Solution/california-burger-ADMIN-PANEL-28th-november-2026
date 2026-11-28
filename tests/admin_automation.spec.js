import { test, expect } from '@playwright/test';

function setupApiMocks(page) {
  return page.route('**/api/**', async (route) => {
    const url = route.request().url();
    const method = route.request().method();
    const headers = route.request().headers();
    const authHeader = headers['authorization'];

    // 1. Admin Login
    if (url.includes('/api/admin/login') && method === 'POST') {
      const postData = route.request().postDataJSON() || {};
      if (postData.email === 'dev@youngdecade.com' && postData.password === 'Youngteam@1234') {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true,
            data: {
              token: 'mock_super_admin_jwt_token_2026',
              admin: {
                id: 'admin_super_1',
                name: 'Super Administrator',
                email: 'dev@youngdecade.com',
                role: 'super_admin'
              }
            }
          })
        });
      }
      return route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, message: 'Invalid credentials.' })
      });
    }

    // 2. Admin Dashboard (Verification)
    if (url.includes('/api/admin/dashboard')) {
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Admin authentication required.' })
        });
      }
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            stats: {
              totalOrders: 1420,
              totalCustomers: 8940,
              activeWaitlists: 7,
              openComplaints: 2
            },
            recentOrders: [
              {
                _id: 'ord_1',
                orderNumber: 'TCB-892101',
                customerName: 'Fahad Al-Otaibi',
                branchName: 'Al Olaya Branch',
                totalAmount: 102.40,
                orderStatus: 'preparing',
                createdAt: new Date().toISOString()
              }
            ]
          }
        })
      });
    }

    // 3. Product Menu
    if (url.includes('/api/menu')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            categories: [{ _id: 'cat_1', nameEn: 'Smashed Burgers' }],
            products: [{ _id: 'prod_1', nameEn: 'The Cali Classic Double Smashed', price: 38 }]
          }
        })
      });
    }

    // 4. Branches
    if (url.includes('/api/branches')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            branches: [
              {
                _id: 'br_1',
                nameEn: 'Al Olaya Branch - Riyadh',
                nameAr: 'فرع العليا - الرياض',
                city: 'Riyadh',
                googleReviewUrl: 'https://g.page/r/california-burger-olaya/review',
                averageRating: 4.8,
                reviewCount: 2340
              }
            ]
          }
        })
      });
    }

    // 5. Digital Waitlists
    if (url.includes('/api/admin/waitlists')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            queue: [
              {
                _id: 'w_1',
                ticketNumber: 'CB-104',
                guestName: 'Mohammed Al-Ghamdi',
                guestPhone: '+966509876543',
                partySize: 4,
                queuePosition: 1,
                estimatedWaitMinutes: 5,
                status: 'waiting',
                branch: { nameEn: 'Al Olaya Branch' }
              }
            ]
          }
        })
      });
    }

    // 6. Complaints
    if (url.includes('/api/admin/complaints')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            complaints: [
              {
                _id: 'cmp_1',
                complaintNumber: 'CMP-104921',
                subject: 'Delivery delay issue',
                description: 'Driver delayed delivery by 15 mins.',
                status: 'open',
                user: { name: 'Khaled Al-Enazi', phone: '+966504443322' },
                branch: { nameEn: 'Al Olaya Branch' }
              }
            ]
          }
        })
      });
    }

    // 7. Orders
    if (url.includes('/api/admin/orders')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            orders: [
              {
                _id: 'ord_1',
                orderNumber: 'TCB-892101',
                user: { name: 'Fahad Al-Otaibi', phone: '+966501234567' },
                branch: { nameEn: 'Al Olaya Branch' },
                deliveryAddress: 'Prince Muhammad Ibn Abd Al Aziz St, Riyadh',
                totalAmount: 102.40,
                deliveryFee: 15.00,
                orderStatus: 'preparing',
                items: [{ nameEn: 'The Cali Classic Double Smashed', quantity: 2, unitPrice: 38 }],
                createdAt: new Date().toISOString()
              }
            ]
          }
        })
      });
    }

    // 8. Customers
    if (url.includes('/api/admin/customers')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            customers: [
              {
                _id: 'u_1',
                name: 'Fahad Al-Otaibi',
                phone: '+966501234567',
                tier: 'silver',
                loyaltyPoints: 480,
                isBlocked: false
              }
            ]
          }
        })
      });
    }

    // 9. Rewards
    if (url.includes('/api/admin/rewards')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            rewards: [
              {
                _id: 'r_1',
                titleEn: 'Free Animal-Style Loaded Fries',
                titleAr: 'بطاطس أنيمال ستايل مجانية',
                pointsRequired: 250,
                rewardType: 'free_product'
              }
            ]
          }
        })
      });
    }

    // 10. Merchandise
    if (url.includes('/api/merchandise')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            merchandise: [
              {
                _id: 'm_1',
                nameEn: 'California Burger Vintage Heavyweight Hoodie',
                price: 199,
                category: 'apparel'
              }
            ]
          }
        })
      });
    }

    // 11. Games
    if (url.includes('/api/admin/games')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            games: [
              {
                _id: 'g_1',
                titleEn: 'Burger Stack Challenge',
                minScoreForReward: 50,
                rewardPoints: 20,
                maxPlaysPerDay: 5,
                isActive: true
              }
            ]
          }
        })
      });
    }

    return route.continue();
  });
}

test.describe('The California Burger - Strict 10 Feature Compliance & Security Suite', () => {

  test('1. Security: Unauthenticated users are redirected to Login page', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('text=THE CALIFORNIA BURGER').first()).toBeVisible();
    await expect(page.locator('text=Administrator Login').first()).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button:has-text("Sign In to Dashboard")')).toBeVisible();

    // Verify dashboard is not accessible
    await expect(page.locator('aside')).not.toBeVisible();
  });

  test('2. Security: Invalid credentials rejection', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await page.fill('input[type="email"]', 'dev@youngdecade.com');
    await page.fill('input[type="password"]', 'WrongPassword!999');
    await page.click('button:has-text("Sign In to Dashboard")');

    await expect(page.locator('text=Invalid credentials')).toBeVisible();
    await expect(page.locator('aside')).not.toBeVisible();
  });

  test('3. Authentication: Login with Initial Super Admin credentials', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await page.fill('input[type="email"]', 'dev@youngdecade.com');
    await page.fill('input[type="password"]', 'Youngteam@1234');
    await page.click('button:has-text("Sign In to Dashboard")');

    // Wait for Dashboard to appear
    await expect(page.locator('aside')).toBeVisible();
    await expect(page.locator('aside')).toContainText('THE CALIFORNIA BURGER');
    await expect(page.locator('aside')).toContainText('dev@youngdecade.com');
  });

  test.describe('Authenticated Admin Operational Modules', () => {
    test.beforeEach(async ({ page }) => {
      await setupApiMocks(page);
      await page.goto('/');
      await page.evaluate(() => {
        localStorage.setItem('tcb_admin_token', 'mock_super_admin_jwt_token_2026');
        localStorage.setItem('tcb_admin_user', JSON.stringify({
          name: 'Super Administrator',
          email: 'dev@youngdecade.com',
          role: 'super_admin'
        }));
      });
      await page.reload();
      await page.waitForLoadState('domcontentloaded');
      await expect(page.locator('aside')).toBeVisible();
    });

    test('4. Strict Scope: Prohibited modules are completely absent from navigation', async ({ page }) => {
      const aside = page.locator('aside');
      await expect(aside.locator('text=Reports & ZATCA Tax')).not.toBeVisible();
      await expect(aside.locator('text=Vouchers & Offers')).not.toBeVisible();
      await expect(aside.locator('text=Push Notifications')).not.toBeVisible();
      await expect(aside.locator('text=Admin Roles & Staff')).not.toBeVisible();
      await expect(aside.locator('text=ZATCA Compliance')).not.toBeVisible();
      await expect(aside.locator('text=VAT Dashboard')).not.toBeVisible();
    });

    test('5. Feature 1 - Product Menu Management', async ({ page }) => {
      await page.locator('aside button:has-text("Product Menu")').click();
      await expect(page.locator('main').locator('text=Product Menu Management').first()).toBeVisible();
    });

    test('6. Feature 2 - Branch Locations', async ({ page }) => {
      await page.locator('aside button:has-text("Branch Locations")').click();
      await expect(page.locator('main').locator('text=Branch Locations (Kingdom of Saudi Arabia)').first()).toBeVisible();
    });

    test('7. Feature 3 - Digital Waitlist with Live Updates', async ({ page }) => {
      await page.locator('aside button:has-text("Digital Waitlist")').click();
      await expect(page.locator('main').locator('text=Digital Waitlist with Live Updates').first()).toBeVisible();
    });

    test('8. Feature 4 - Customer Complaints Management', async ({ page }) => {
      await page.locator('aside button:has-text("Customer Complaints")').click();
      await expect(page.locator('main').locator('text=Customer Complaints & Inquiries').first()).toBeVisible();
    });

    test('9. Feature 5 - Google Review Links', async ({ page }) => {
      await page.locator('aside button:has-text("Google Review Links")').click();
      await expect(page.locator('main').locator('text=Google Reviews Configuration').first()).toBeVisible();
    });

    test('10. Feature 6 - Online Delivery Orders (No ZATCA/Payment Gateways)', async ({ page }) => {
      await page.locator('aside button:has-text("Delivery Orders")').click();
      await expect(page.locator('main').locator('text=Online Delivery Orders Management').first()).toBeVisible();
      await expect(page.locator('main').locator('text=ZATCA Phase 1/2 TLV Valid')).not.toBeVisible();
    });

    test('11. Feature 7 - Customer Accounts & Loyalty Rewards', async ({ page }) => {
      await page.locator('aside button:has-text("Customer Accounts")').click();
      await expect(page.locator('main').locator('text=Customer Accounts & Profiles').first()).toBeVisible();

      await page.locator('aside button:has-text("Loyalty & Rewards")').click();
      await expect(page.locator('main').locator('text=Loyalty Points and Rewards Catalogue').first()).toBeVisible();
    });

    test('12. Feature 8 - Merchandise Store', async ({ page }) => {
      await page.locator('aside button:has-text("Merchandise Store")').click();
      await expect(page.locator('main').locator('text=Official Merchandise Store').first()).toBeVisible();
    });

    test('13. Feature 9 - Bilingual Content (EN/AR)', async ({ page }) => {
      await page.locator('aside button:has-text("Bilingual Content (EN/AR)")').click();
      await expect(page.locator('main').locator('text=Bilingual Language Support').first()).toBeVisible();
    });

    test('14. Feature 10 - Interactive Waiting Games', async ({ page }) => {
      await page.locator('aside button:has-text("Interactive Games")').click();
      await expect(page.locator('main').locator('text=Interactive Games While Waiting').first()).toBeVisible();
    });

    test('15. Infrastructure - Application Settings (Clean, No ZATCA)', async ({ page }) => {
      await page.locator('aside button:has-text("Application Settings")').click();
      await expect(page.locator('main').locator('text=Application Settings (Saudi Arabia)').first()).toBeVisible();
      await expect(page.locator('main').locator('text=Company Legal Name (English)').first()).toBeVisible();
      await expect(page.locator('main').locator('text=ZATCA VAT ID')).not.toBeVisible();
    });

    test('16. Security: Sign Out invalidates session and prevents back navigation', async ({ page }) => {
      const signOutBtn = page.locator('aside button[title="Sign Out"]');
      await expect(signOutBtn).toBeVisible();
      await signOutBtn.click();

      // Must return to login
      await expect(page.locator('text=Administrator Login').first()).toBeVisible();
      await expect(page.locator('aside')).not.toBeVisible();

      // Check localStorage is cleared
      const token = await page.evaluate(() => localStorage.getItem('tcb_admin_token'));
      expect(token).toBeNull();

      // Reload must keep user on Login page
      await page.reload();
      await expect(page.locator('text=Administrator Login').first()).toBeVisible();
      await expect(page.locator('aside')).not.toBeVisible();
    });
  });
});

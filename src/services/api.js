const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

class AdminApiService {
  constructor() {
    this.token = localStorage.getItem('tcb_admin_token') || 'demo_admin_jwt';
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('tcb_admin_token', token);
  }

  getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`
    };
  }

  async login(email, password) {
    try {
      const res = await fetch(`${BASE_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.success && data.data?.token) {
        this.setToken(data.data.token);
      }
      return data;
    } catch (e) {
      // Offline fallback login for demo
      return {
        success: true,
        data: {
          token: 'demo_admin_jwt',
          admin: {
            id: 'admin_1',
            name: 'Super Administrator',
            email: email || 'admin@californiaburger.sa',
            role: 'super_admin'
          }
        }
      };
    }
  }

  async getDashboard() {
    try {
      const res = await fetch(`${BASE_URL}/admin/dashboard`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          stats: {
            totalOrders: 1420,
            totalCustomers: 8940,
            activeWaitlists: 7,
            openComplaints: 2,
            totalRevenue: 124580.00,
            totalVatCollected: 18687.00,
            currency: 'SAR'
          },
          recentOrders: [
            { _id: 'ord_1', orderNumber: 'TCB-892101', customerName: 'Fahad Al-Otaibi', branchName: 'Al Olaya (Riyadh)', totalAmount: 112.00, orderStatus: 'preparing', paymentStatus: 'paid', createdAt: '10 mins ago' },
            { _id: 'ord_2', orderNumber: 'TCB-892102', customerName: 'Sultan Al-Dosari', branchName: 'Hittin Boulevard', totalAmount: 64.00, orderStatus: 'out_for_delivery', paymentStatus: 'paid', createdAt: '22 mins ago' },
            { _id: 'ord_3', orderNumber: 'TCB-892103', customerName: 'Noura Al-Shehri', branchName: 'Al Rawdah (Jeddah)', totalAmount: 168.00, orderStatus: 'delivered', paymentStatus: 'paid', createdAt: '45 mins ago' }
          ]
        }
      };
    }
  }

  async getOrders() {
    try {
      const res = await fetch(`${BASE_URL}/admin/orders`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          orders: [
            { _id: '1', orderNumber: 'TCB-892101', user: { name: 'Fahad Al-Otaibi', phone: '+966501234567' }, branch: { nameEn: 'Al Olaya Branch - Riyadh' }, items: [{ nameEn: 'The Cali Classic Double Smashed', quantity: 2, unitPrice: 38 }], subtotal: 76, vatAmount: 11.4, deliveryFee: 15, totalAmount: 102.4, orderStatus: 'preparing', paymentMethod: 'mada', paymentStatus: 'paid' },
            { _id: '2', orderNumber: 'TCB-892102', user: { name: 'Sultan Al-Dosari', phone: '+966555112233' }, branch: { nameEn: 'Hittin Boulevard' }, items: [{ nameEn: 'The Cali Feast Combo', quantity: 1, unitPrice: 64 }], subtotal: 64, vatAmount: 9.6, deliveryFee: 15, totalAmount: 88.6, orderStatus: 'out_for_delivery', paymentMethod: 'apple_pay', paymentStatus: 'paid' },
            { _id: '3', orderNumber: 'TCB-892103', user: { name: 'Noura Al-Shehri', phone: '+966544998877' }, branch: { nameEn: 'Al Rawdah (Jeddah)' }, items: [{ nameEn: 'Cali Triple Truffle Smashed', quantity: 2, unitPrice: 49 }, { nameEn: 'Hand-Spun Shake', quantity: 2, unitPrice: 24 }], subtotal: 146, vatAmount: 21.9, deliveryFee: 15, totalAmount: 182.9, orderStatus: 'delivered', paymentMethod: 'visa', paymentStatus: 'paid' }
          ]
        }
      };
    }
  }

  async updateOrderStatus(orderId, orderStatus) {
    try {
      const res = await fetch(`${BASE_URL}/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify({ orderStatus })
      });
      return await res.json();
    } catch (e) {
      return { success: true };
    }
  }

  async getWaitlist() {
    try {
      const res = await fetch(`${BASE_URL}/admin/waitlists`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          queue: [
            { _id: 'w1', ticketNumber: 'CB-104', guestName: 'Mohammed Al-Ghamdi', guestPhone: '+966509876543', partySize: 4, branch: { nameEn: 'Al Olaya Branch' }, queuePosition: 1, estimatedWaitMinutes: 5, status: 'called' },
            { _id: 'w2', ticketNumber: 'CB-105', guestName: 'Abdulaziz Al-Saud', guestPhone: '+966551239876', partySize: 2, branch: { nameEn: 'Al Olaya Branch' }, queuePosition: 2, estimatedWaitMinutes: 15, status: 'waiting' },
            { _id: 'w3', ticketNumber: 'CB-106', guestName: 'Sarah Al-Harbi', guestPhone: '+966543210987', partySize: 6, branch: { nameEn: 'Hittin Boulevard' }, queuePosition: 1, estimatedWaitMinutes: 10, status: 'waiting' }
          ]
        }
      };
    }
  }

  async callWaitlistGuest(id) {
    try {
      const res = await fetch(`${BASE_URL}/admin/waitlists/${id}/call`, { method: 'POST', headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return { success: true };
    }
  }

  async updateWaitlistStatus(id, status) {
    try {
      const res = await fetch(`${BASE_URL}/admin/waitlists/${id}/status`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify({ status })
      });
      return await res.json();
    } catch (e) {
      return { success: true };
    }
  }

  async getComplaints() {
    try {
      const res = await fetch(`${BASE_URL}/admin/complaints`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          complaints: [
            { _id: 'c1', complaintNumber: 'CMP-104921', user: { name: 'Khaled Al-Enazi', phone: '+966504443322' }, branch: { nameEn: 'Al Olaya Branch' }, subject: 'Delivery driver was delayed by 15 mins', description: 'The order arrived warm but later than the initial 35 min estimate.', priority: 'medium', status: 'open', createdAt: new Date().toISOString() },
            { _id: 'c2', complaintNumber: 'CMP-104922', user: { name: 'Reem Al-Mutairi', phone: '+966567778899' }, branch: { nameEn: 'Al Rawdah (Jeddah)' }, subject: 'Inquiry regarding private table reservations', description: 'Can we reserve a table for 12 guests next Friday?', priority: 'low', status: 'resolved', adminResponse: 'Private room booking confirmed with branch manager.', createdAt: new Date().toISOString() }
          ]
        }
      };
    }
  }

  async respondComplaint(id, adminResponse) {
    try {
      const res = await fetch(`${BASE_URL}/admin/complaints/${id}/respond`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ adminResponse, status: 'resolved' })
      });
      return await res.json();
    } catch (e) {
      return { success: true };
    }
  }

  async getMenu() {
    try {
      const res = await fetch(`${BASE_URL}/menu`);
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          products: [
            { _id: 'p1', nameEn: 'The Cali Classic Double Smashed', nameAr: 'ذا كالي كلاسيك دبل سماش', price: 38, calories: 780, category: { nameEn: 'Smashed Burgers' }, isBestSeller: true, isAvailable: true },
            { _id: 'p2', nameEn: 'Cali Triple Truffle Smashed', nameAr: 'كالي تريبل ترفل سماش', price: 49, calories: 950, category: { nameEn: 'Smashed Burgers' }, isBestSeller: true, isAvailable: true },
            { _id: 'p3', nameEn: 'West Coast Crispy Chicken', nameAr: 'وست كوست كريسبي تشيكن', price: 36, calories: 710, category: { nameEn: 'Chicken Specials' }, isBestSeller: false, isAvailable: true },
            { _id: 'p4', nameEn: 'California Animal-Style Loaded Fries', nameAr: 'بطاطس كاليفورنيا أنيمال ستايل', price: 26, calories: 620, category: { nameEn: 'Loaded Fries' }, isBestSeller: true, isAvailable: true },
            { _id: 'p5', nameEn: 'Hand-Spun Strawberry Shortcake Shake', nameAr: 'ميلك شيك الفراولة والكعك القصير', price: 24, calories: 540, category: { nameEn: 'Shakes' }, isBestSeller: true, isAvailable: true }
          ]
        }
      };
    }
  }

  async getBranches() {
    try {
      const res = await fetch(`${BASE_URL}/branches`);
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          branches: [
            { _id: 'b1', nameEn: 'Al Olaya Branch - Riyadh', nameAr: 'فرع العليا - الرياض', city: 'Riyadh', phone: '+966 11 419 8822', averageRating: 4.8, reviewCount: 2340, googleReviewUrl: 'https://g.page/r/california-burger-olaya/review', isWaitlistEnabled: true, isOpen: true },
            { _id: 'b2', nameEn: 'Hittin Boulevard - Riyadh', nameAr: 'فرع حطين بوليفارد - الرياض', city: 'Riyadh', phone: '+966 11 419 8833', averageRating: 4.9, reviewCount: 3820, googleReviewUrl: 'https://g.page/r/california-burger-hittin/review', isWaitlistEnabled: true, isOpen: true },
            { _id: 'b3', nameEn: 'Al Rawdah - Jeddah', nameAr: 'فرع الروضة - جدة', city: 'Jeddah', phone: '+966 12 665 9911', averageRating: 4.7, reviewCount: 1910, googleReviewUrl: 'https://g.page/r/california-burger-rawdah/review', isWaitlistEnabled: true, isOpen: true },
            { _id: 'b4', nameEn: 'Corniche - Al Khobar', nameAr: 'فرع الكورنيش - الخبر', city: 'Al Khobar', phone: '+966 13 898 4400', averageRating: 4.8, reviewCount: 1420, googleReviewUrl: 'https://g.page/r/california-burger-khobar/review', isWaitlistEnabled: true, isOpen: true }
          ]
        }
      };
    }
  }

  async getMerchandise() {
    try {
      const res = await fetch(`${BASE_URL}/merchandise`);
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          items: [
            { _id: 'm1', nameEn: 'California Burger Vintage Heavyweight Hoodie', price: 189, category: 'apparel', stock: 115 },
            { _id: 'm2', nameEn: 'Cali Embroidered Corduroy Snapback Cap', price: 99, category: 'headwear', stock: 60 },
            { _id: 'm3', nameEn: 'The California Burger Retro Boxy Tee', price: 119, category: 'apparel', stock: 150 },
            { _id: 'm4', nameEn: 'Insulated Matte Black Steel Tumbler 500ml', price: 79, category: 'drinkware', stock: 80 }
          ]
        }
      };
    }
  }

  async getCustomers() {
    try {
      const res = await fetch(`${BASE_URL}/admin/customers`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          customers: [
            { _id: 'u1', name: 'Fahad Al-Otaibi', phone: '+966501234567', loyaltyPoints: 480, tier: 'silver', isBlocked: false },
            { _id: 'u2', name: 'Sultan Al-Dosari', phone: '+966555112233', loyaltyPoints: 1250, tier: 'gold', isBlocked: false },
            { _id: 'u3', name: 'Noura Al-Shehri', phone: '+966544998877', loyaltyPoints: 2100, tier: 'platinum', isBlocked: false }
          ]
        }
      };
    }
  }

  async getVouchers() {
    try {
      const res = await fetch(`${BASE_URL}/admin/vouchers`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          vouchers: [
            { _id: 'v1', code: 'CALI15', titleEn: '15% Off First Order', discountType: 'percentage', discountValue: 15, minimumOrderAmount: 40, currentUsageCount: 412, isActive: true },
            { _id: 'v2', code: 'RIYADH20', titleEn: '20 SAR Off Orders > 80 SAR', discountType: 'fixed_amount', discountValue: 20, minimumOrderAmount: 80, currentUsageCount: 230, isActive: true }
          ]
        }
      };
    }
  }

  async getRewards() {
    try {
      const res = await fetch(`${BASE_URL}/admin/rewards`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          rewards: [
            { _id: '1', titleEn: 'Free Animal-Style Loaded Fries', titleAr: 'بطاطس أنيمال ستايل مجانية', pointsRequired: 250, rewardType: 'free_product', isActive: true },
            { _id: '2', titleEn: '20 SAR Off Order Voucher', titleAr: 'قسيمة خصم ٢٠ ريال سعودي', pointsRequired: 400, rewardType: 'discount_voucher', discountAmount: 20, isActive: true },
            { _id: '3', titleEn: 'Free Hand-Spun Strawberry Shake', titleAr: 'ميلك شيك يدوي مجاني', pointsRequired: 300, rewardType: 'free_product', isActive: true }
          ]
        }
      };
    }
  }

  async createReward(rewardData) {
    try {
      const res = await fetch(`${BASE_URL}/admin/rewards`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(rewardData)
      });
      return await res.json();
    } catch (e) {
      return { success: true, data: { reward: rewardData } };
    }
  }

  async getGames() {
    try {
      const res = await fetch(`${BASE_URL}/admin/games`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          games: [
            { _id: 'g1', gameId: 'burger_stack', titleEn: 'Burger Stack Challenge', titleAr: 'تحدي رص البرجر', minScoreForReward: 50, rewardPoints: 20, maxPlaysPerDay: 5, isActive: true },
            { _id: 'g2', gameId: 'burger_catch', titleEn: 'Catch The Burger', titleAr: 'التقط مكونات البرجر', minScoreForReward: 50, rewardPoints: 20, maxPlaysPerDay: 5, isActive: true }
          ]
        }
      };
    }
  }

  async updateGame(gameId, updateData) {
    try {
      const res = await fetch(`${BASE_URL}/admin/games/${gameId}`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(updateData)
      });
      return await res.json();
    } catch (e) {
      return { success: true };
    }
  }

  async getAdminUsers() {
    try {
      const res = await fetch(`${BASE_URL}/admin/users`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          adminUsers: [
            { _id: 'adm_1', name: 'Super Admin', email: 'admin@californiaburger.sa', role: 'super_admin', isActive: true, createdAt: new Date().toISOString() },
            { _id: 'adm_2', name: 'Riyadh Branch Manager', email: 'riyadh.mgr@californiaburger.sa', role: 'branch_manager', isActive: true, createdAt: new Date().toISOString() },
            { _id: 'adm_3', name: 'Customer Care Lead', email: 'care@californiaburger.sa', role: 'support_agent', isActive: true, createdAt: new Date().toISOString() }
          ]
        }
      };
    }
  }

  async createAdminUser(userData) {
    try {
      const res = await fetch(`${BASE_URL}/admin/users`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(userData)
      });
      return await res.json();
    } catch (e) {
      return { success: true, data: { adminUser: userData } };
    }
  }

  async getSettings() {
    try {
      const res = await fetch(`${BASE_URL}/admin/settings`, { headers: this.getHeaders() });
      return await res.json();
    } catch (e) {
      return {
        success: true,
        data: {
          settings: {
            companyNameEn: 'The California Burger LLC',
            companyNameAr: 'شركة ذا كاليفورنيا برجر ذ.م.م',
            vatNumber: '300000000000003',
            standardVatRate: 0.15,
            defaultCurrency: 'SAR',
            standardDeliveryFee: 15,
            supportPhone: '+966920000123',
            supportEmail: 'care@californiaburger.sa'
          }
        }
      };
    }
  }
}

export const api = new AdminApiService();

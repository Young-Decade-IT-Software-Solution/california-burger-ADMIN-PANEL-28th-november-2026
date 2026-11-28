const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

class AdminApiService {
  constructor() {
    this.token = localStorage.getItem('tcb_admin_token') || '';
  }

  setToken(token) {
    this.token = token || '';
    if (token) {
      localStorage.setItem('tcb_admin_token', token);
    } else {
      localStorage.removeItem('tcb_admin_token');
    }
  }

  getToken() {
    return this.token || localStorage.getItem('tcb_admin_token') || '';
  }

  logout() {
    this.token = '';
    localStorage.removeItem('tcb_admin_token');
    localStorage.removeItem('tcb_admin_user');
  }

  getHeaders() {
    const token = this.getToken();
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  }

  async handleResponse(res) {
    if (res.status === 401) {
      this.logout();
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.dispatchEvent(new Event('tcb_auth_expired'));
      }
      return { success: false, message: 'Session expired or unauthorized. Please sign in.' };
    }
    try {
      return await res.json();
    } catch (e) {
      return { success: false, message: `Server returned HTTP ${res.status}` };
    }
  }

  // 1. Authentication
  async login(email, password) {
    const res = await fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.success && data.data?.token) {
      this.setToken(data.data.token);
      if (data.data?.admin) {
        localStorage.setItem('tcb_admin_user', JSON.stringify(data.data.admin));
      }
    }
    return data;
  }

  async verifySession() {
    const token = this.getToken();
    if (!token) {
      return { success: false, message: 'No active session token' };
    }
    try {
      const res = await fetch(`${BASE_URL}/admin/dashboard`, {
        headers: this.getHeaders()
      });
      return await this.handleResponse(res);
    } catch (e) {
      return { success: false, message: e.message };
    }
  }

  // 2. Dashboard Analytics (Operational Metrics)
  async getDashboard() {
    const res = await fetch(`${BASE_URL}/admin/dashboard`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  // 3. Product Menu (Feature 1)
  async getProducts() {
    const res = await fetch(`${BASE_URL}/menu`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async getMenu() {
    return await this.getProducts();
  }

  async createProduct(productData) {
    const res = await fetch(`${BASE_URL}/admin/products`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(productData)
    });
    return await this.handleResponse(res);
  }

  async updateProduct(id, productData) {
    const res = await fetch(`${BASE_URL}/admin/products/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(productData)
    });
    return await this.handleResponse(res);
  }

  async deleteProduct(id) {
    const res = await fetch(`${BASE_URL}/admin/products/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    });
    return await this.handleResponse(res);
  }

  // 4. Branch Locations & Google Reviews (Features 2 & 5)
  async getBranches() {
    const res = await fetch(`${BASE_URL}/branches`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async createBranch(branchData) {
    const res = await fetch(`${BASE_URL}/admin/branches`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(branchData)
    });
    return await this.handleResponse(res);
  }

  async updateBranch(id, branchData) {
    const res = await fetch(`${BASE_URL}/admin/branches/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(branchData)
    });
    return await this.handleResponse(res);
  }

  async getReviews() {
    const res = await fetch(`${BASE_URL}/branches`, { headers: this.getHeaders() });
    const data = await this.handleResponse(res);
    if (data.success && data.data?.branches) {
      return {
        success: true,
        data: {
          reviews: data.data.branches.map(b => ({
            branchId: b._id,
            branchName: b.nameEn,
            branchNameAr: b.nameAr,
            city: b.city,
            averageRating: b.averageRating || 4.8,
            reviewCount: b.reviewCount || 1200,
            googleReviewUrl: b.googleReviewUrl
          }))
        }
      };
    }
    return data;
  }

  // 5. Digital Waitlist (Feature 3)
  async getWaitlist() {
    const res = await fetch(`${BASE_URL}/admin/waitlists`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async callWaitlistGuest(id) {
    const res = await fetch(`${BASE_URL}/admin/waitlists/${id}/call`, {
      method: 'POST',
      headers: this.getHeaders()
    });
    return await this.handleResponse(res);
  }

  async updateWaitlistStatus(id, status) {
    const res = await fetch(`${BASE_URL}/admin/waitlists/${id}/status`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ status })
    });
    return await this.handleResponse(res);
  }

  // 6. Customer Complaints (Feature 4)
  async getComplaints() {
    const res = await fetch(`${BASE_URL}/admin/complaints`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async respondToComplaint(id, responseText) {
    const res = await fetch(`${BASE_URL}/admin/complaints/${id}/respond`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ response: responseText })
    });
    return await this.handleResponse(res);
  }

  // 7. Delivery Orders (Feature 6)
  async getOrders() {
    const res = await fetch(`${BASE_URL}/admin/orders`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async updateOrderStatus(orderId, orderStatus) {
    const res = await fetch(`${BASE_URL}/admin/orders/${orderId}/status`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ orderStatus })
    });
    return await this.handleResponse(res);
  }

  // 8. Customer Accounts & Loyalty Points (Feature 7)
  async getCustomers() {
    const res = await fetch(`${BASE_URL}/admin/customers`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async toggleCustomerStatus(id) {
    const res = await fetch(`${BASE_URL}/admin/customers/${id}/toggle-status`, {
      method: 'PUT',
      headers: this.getHeaders()
    });
    return await this.handleResponse(res);
  }

  async getLoyaltySummary() {
    const res = await fetch(`${BASE_URL}/loyalty/summary`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async getRewards() {
    const res = await fetch(`${BASE_URL}/admin/rewards`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async createReward(rewardData) {
    const res = await fetch(`${BASE_URL}/admin/rewards`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(rewardData)
    });
    return await this.handleResponse(res);
  }

  // 9. Merchandise Store (Feature 8)
  async getMerchandise() {
    const res = await fetch(`${BASE_URL}/merchandise`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async createMerchandise(itemData) {
    const res = await fetch(`${BASE_URL}/admin/merchandise`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(itemData)
    });
    return await this.handleResponse(res);
  }

  async updateMerchandise(id, itemData) {
    const res = await fetch(`${BASE_URL}/admin/merchandise/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(itemData)
    });
    return await this.handleResponse(res);
  }

  // 10. Interactive Waiting Games (Feature 10)
  async getGames() {
    const res = await fetch(`${BASE_URL}/admin/games`, { headers: this.getHeaders() });
    return await this.handleResponse(res);
  }

  async updateGameConfig(id, config) {
    const res = await fetch(`${BASE_URL}/admin/games/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(config)
    });
    return await this.handleResponse(res);
  }

  async updateGame(id, config) {
    return await this.updateGameConfig(id, config);
  }

  // 11. Core Application Settings (Infrastructure)
  async getSettings() {
    const res = await fetch(`${BASE_URL}/branches`, { headers: this.getHeaders() });
    // Default system settings
    return {
      success: true,
      data: {
        settings: {
          companyNameEn: 'The California Burger LLC',
          companyNameAr: 'شركة ذا كاليفورنيا برجر ذ.م.م',
          defaultCurrency: 'SAR',
          standardDeliveryFee: 15,
          supportPhone: '+966920000123',
          supportEmail: 'care@californiaburger.sa'
        }
      }
    };
  }
}

export const api = new AdminApiService();

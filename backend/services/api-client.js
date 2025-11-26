// Reusable API client for frontend integration
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api"

class ApiClient {
  constructor() {
    this.token = localStorage.getItem("authToken")
  }

  setToken(token) {
    this.token = token
    localStorage.setItem("authToken", token)
  }

  clearToken() {
    this.token = null
    localStorage.removeItem("authToken")
  }

  getHeaders() {
    const headers = {
      "Content-Type": "application/json",
    }
    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`
    }
    return headers
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const response = await fetch(url, {
      ...options,
      headers: this.getHeaders(),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "API request failed")
    }

    return response.json()
  }

  // Auth endpoints
  async login(email, password) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async register(email, password, name) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    })
  }

  // Events endpoints
  async getEvents() {
    return this.request("/events")
  }

  async getEvent(id) {
    return this.request(`/events/${id}`)
  }

  async createEvent(eventData) {
    return this.request("/events", {
      method: "POST",
      body: JSON.stringify(eventData),
    })
  }

  async updateEvent(id, eventData) {
    return this.request(`/events/${id}`, {
      method: "PUT",
      body: JSON.stringify(eventData),
    })
  }

  async deleteEvent(id) {
    return this.request(`/events/${id}`, {
      method: "DELETE",
    })
  }

  // Gallery endpoints
  async getGallery() {
    return this.request("/gallery")
  }

  async uploadGalleryImage(formData) {
    const url = `${API_BASE_URL}/gallery/upload`
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Upload failed")
    }

    return response.json()
  }

  async deleteGalleryImage(id) {
    return this.request(`/gallery/${id}`, {
      method: "DELETE",
    })
  }

  // CCTV endpoints
  async getCCTV() {
    return this.request("/cctv")
  }

  async uploadCCTV(formData) {
    const url = `${API_BASE_URL}/cctv/upload`
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Upload failed")
    }

    return response.json()
  }

  async deleteCCTV(id) {
    return this.request(`/cctv/${id}`, {
      method: "DELETE",
    })
  }
}

export default new ApiClient()

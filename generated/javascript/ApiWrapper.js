// Generated API Wrapper for JavaScript
// Generated from API specification


class ApiWrapper {
  constructor(options) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers || {};
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.headers,
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }
}

module.exports = { ApiWrapper };


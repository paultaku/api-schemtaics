// Generated API Adaptor for JavaScript
// Generated from API specification


class ApiAdaptor {
  constructor(config) {
    this.config = {
      timeout: 5000,
      retries: 3,
      ...config,
    };
  }

  async execute(endpoint, options = {}) {
    try {
      const response = await this.wrapper.request(endpoint, options);
      return response;
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  setWrapper(wrapper) {
    this.wrapper = wrapper;
  }
}

module.exports = { ApiAdaptor };


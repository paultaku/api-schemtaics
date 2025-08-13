// Generated API Request for JavaScript
// Generated from API specification


class ApiRequest {
  static create(options = {}) {
    const { method = 'GET', body, query, headers = {} } = options;
    
    const url = new URL(window.location.href);
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }
    
    return {
      method,
      url: url.toString(),
      body: body ? JSON.stringify(body) : undefined,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };
  }
}

module.exports = { ApiRequest };


// Generated API Request for TypeScript
// Generated from API specification


export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: any;
  query?: Record<string, string>;
  headers?: Record<string, string>;
}

export class ApiRequest {
  static create(options: ApiRequestOptions = {}) {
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


// Generated API Wrapper for TypeScript
// Generated from API specification


export interface ApiWrapperOptions {
  baseUrl: string;
  headers?: Record<string, string>;
}

export class ApiWrapper {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(options: ApiWrapperOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers || {};
  }

  async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.headers,
        ...options?.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }
}


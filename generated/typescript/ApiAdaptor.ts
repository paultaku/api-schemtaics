// Generated API Adaptor for TypeScript
// Generated from API specification


export interface ApiAdaptorConfig {
  baseUrl: string;
  timeout?: number;
  retries?: number;
}

export class ApiAdaptor {
  private config: ApiAdaptorConfig;
  private wrapper: any;

  constructor(config: ApiAdaptorConfig) {
    this.config = {
      timeout: 5000,
      retries: 3,
      ...config,
    };
  }

  async execute<T>(endpoint: string, options?: any): Promise<T> {
    try {
      const response = await this.wrapper.request(endpoint, options);
      return response;
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  setWrapper(wrapper: any) {
    this.wrapper = wrapper;
  }
}


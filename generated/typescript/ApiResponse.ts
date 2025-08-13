// Generated API Response for TypeScript
// Generated from API specification


export interface ApiResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  ok: boolean;
}

export class ApiResponseHandler {
  static handle<T>(response: Response): Promise<ApiResponse<T>> {
    return response.json().then(data => ({
      data,
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      ok: response.ok,
    }));
  }

  static isSuccess(response: ApiResponse): boolean {
    return response.ok && response.status >= 200 && response.status < 300;
  }
}


// Generated API Response for JavaScript
// Generated from API specification


class ApiResponseHandler {
  static async handle(response) {
    const data = await response.json();
    return {
      data,
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      ok: response.ok,
    };
  }

  static isSuccess(response) {
    return response.ok && response.status >= 200 && response.status < 300;
  }
}

module.exports = { ApiResponseHandler };


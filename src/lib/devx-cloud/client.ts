/**
 * DevX Code Cloud Client
 * 
 * This adapter provides a unified interface for cloud database and auth.
 * When DevX Cloud is enabled, it will use the platform's injected env vars.
 * When Cloud is disabled, it falls back to local SQLite via Drizzle.
 */

// Check if DevX Cloud is enabled via environment
export const isCloudEnabled = (): boolean => {
  return !!process.env.DEVX_CLOUD_API_URL;
};

export const getCloudApiUrl = (): string | undefined => {
  return process.env.DEVX_CLOUD_API_URL;
};

export const getCloudAuthToken = (): string | undefined => {
  return process.env.DEVX_CLOUD_AUTH_TOKEN;
};

/**
 * Cloud API client for making authenticated requests to DevX Cloud
 */
export class DevXCloudClient {
  private baseUrl: string;
  private authToken: string;

  constructor(baseUrl?: string, authToken?: string) {
    this.baseUrl = baseUrl || getCloudApiUrl() || '';
    this.authToken = authToken || getCloudAuthToken() || '';
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.authToken}`,
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`Cloud API error: ${response.statusText}`);
    }

    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

// Singleton instance
let cloudClient: DevXCloudClient | null = null;

export const getCloudClient = (): DevXCloudClient | null => {
  if (!isCloudEnabled()) {
    return null;
  }
  
  if (!cloudClient) {
    cloudClient = new DevXCloudClient();
  }
  
  return cloudClient;
};

export interface ApiTestRequest {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  body?: string;
  headers?: Record<string, string>;
}

export interface ApiTestResponse {
  status: number;
  statusText: string;
  body: unknown;
  duration: number;
  timestamp: string;
}

export interface ApiLog {
  id: string;
  request: ApiTestRequest;
  response?: ApiTestResponse;
  error?: string;
  timestamp: string;
}

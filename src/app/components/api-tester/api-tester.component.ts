import { Component, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ApiTestRequest, ApiTestResponse, ApiLog } from '../../models/api-request.model';
import { AuthService } from '../../services/auth.service';

interface Preset {
  label: string;
  method: ApiTestRequest['method'];
  endpoint: string;
  body?: string;
}

@Component({
  selector: 'app-api-tester',
  templateUrl: './api-tester.component.html',
  styleUrls: ['./api-tester.component.css'],
  standalone: false
})
export class ApiTesterComponent {
  baseUrl = 'http://localhost:3000/api';
  method   = signal<ApiTestRequest['method']>('GET');
  endpoint = signal('/products');
  body     = signal('');
  sending  = signal(false);
  logs     = signal<ApiLog[]>([]);
  selected = signal<ApiLog | null>(null);

  methods: ApiTestRequest['method'][] = ['GET', 'POST', 'PUT', 'DELETE'];

  presets: Preset[] = [
    { label: 'Get JWT token',   method: 'GET',    endpoint: '/auth/token' },
    { label: 'List products',   method: 'GET',    endpoint: '/products' },
    { label: 'Get product #1',  method: 'GET',    endpoint: '/products/1' },
    { label: 'Get stats',       method: 'GET',    endpoint: '/products/stats' },
    {
      label: 'Create product',  method: 'POST',   endpoint: '/products',
      body: JSON.stringify({ name: 'Widget Pro', category: 'Electronics', price: 49.99, stock: 100, description: 'A great widget' }, null, 2)
    },
    {
      label: 'Update product',  method: 'PUT',    endpoint: '/products/1',
      body: JSON.stringify({ price: 59.99, stock: 80 }, null, 2)
    },
    { label: 'Delete product',  method: 'DELETE', endpoint: '/products/1' },
    { label: 'Reset mock data', method: 'POST',   endpoint: '/products/reset' },
  ];

  constructor(private http: HttpClient, private auth: AuthService) {}

  applyPreset(p: Preset) {
    this.method.set(p.method);
    this.endpoint.set(p.endpoint);
    this.body.set(p.body ?? '');
  }

  send() {
    const url = `${this.baseUrl}${this.endpoint()}`;
    const start = performance.now();
    this.sending.set(true);

    const logId = crypto.randomUUID();

    const token = this.auth.getToken();
    const sentHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) sentHeaders['Authorization'] = `Bearer ${token}`;

    const req: ApiTestRequest = {
      method: this.method(), endpoint: this.endpoint(), body: this.body(), headers: sentHeaders,
    };

    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    let parsedBody: unknown = undefined;

    if (['POST', 'PUT'].includes(this.method()) && this.body()) {
      try { parsedBody = JSON.parse(this.body()); } catch {
        this.pushLog(logId, req, undefined, 'Invalid JSON in request body');
        this.sending.set(false);
        return;
      }
    }

    this.http.request(this.method(), url, {
      body: parsedBody,
      headers,
      observe: 'response'
    }).subscribe({
      next: (res) => {
        const resp: ApiTestResponse = {
          status: res.status,
          statusText: res.statusText,
          body: res.body,
          duration: Math.round(performance.now() - start),
          timestamp: new Date().toISOString()
        };
        this.pushLog(logId, req, resp);
        this.sending.set(false);
      },
      error: (err) => {
        const resp: ApiTestResponse = {
          status: err.status ?? 0,
          statusText: err.statusText ?? 'Network Error',
          body: err.error,
          duration: Math.round(performance.now() - start),
          timestamp: new Date().toISOString()
        };
        this.pushLog(logId, req, resp, err.status === 0 ? 'Cannot connect to API server' : undefined);
        this.sending.set(false);
      }
    });
  }

  private pushLog(id: string, req: ApiTestRequest, res?: ApiTestResponse, error?: string) {
    const log: ApiLog = { id, request: req, response: res, error, timestamp: new Date().toISOString() };
    this.logs.update(list => [log, ...list]);
    this.selected.set(log);
  }

  clearLogs() { this.logs.set([]); this.selected.set(null); }

  statusClass(status: number): string {
    if (status >= 200 && status < 300) return 'status-ok';
    if (status >= 400 && status < 500) return 'status-warn';
    return 'status-err';
  }

  formatJson(val: unknown): string {
    try { return JSON.stringify(val, null, 2); } catch { return String(val); }
  }
}

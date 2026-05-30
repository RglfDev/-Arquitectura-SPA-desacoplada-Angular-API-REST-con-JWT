import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface TokenResponse {
  data: { token: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _token = signal<string | null>(null);
  readonly token = this._token.asReadonly();

  constructor(private http: HttpClient) {}

  loadToken(): Observable<TokenResponse> {
    return this.http
      .get<TokenResponse>('http://localhost:3000/api/auth/token')
      .pipe(tap(res => this._token.set(res.data.token)));
  }

  getToken(): string | null {
    return this._token();
  }
}

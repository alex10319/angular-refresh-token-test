import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private role: string | null = null;

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getRefreshToken(): string | null {
    return this.refreshToken;
  }

  getRole(): string | null {
    return this.role;
  }

  login(): Observable<any> {
    // TODO: implement mock login
    return of(null);
  }

  refresh(): Observable<any> {
    // TODO: implement mock refresh
    return of(null);
  }

  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.role = null;
  }
}

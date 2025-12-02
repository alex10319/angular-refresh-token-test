import { inject, Injectable } from '@angular/core';
import { delay, Observable, of, tap, throwError } from 'rxjs';
import { StorageService } from './storage-service.service';
import { User } from '../interfaces/user.interface';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private storageService = inject(StorageService);
  
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private role: string | null = null;

  private mockUsers: User[] = [
    {
      username: 'juanperez',
      password: '123',
      role: 'admin',
      email: 'admin@gmail.com'
    },
    {
      username: 'johndoe',
      password: '123',
      role: 'user',
      email: 'user@gmail.com'
    }
  ];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    this.accessToken = this.storageService.getToken();
    this.refreshToken = this.storageService.getRefreshToken();
    this.role = this.storageService.getRole();
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getRefreshToken(): string | null {
    return this.refreshToken;
  }

  getRole(): string | null {
    return this.role;
  }
  isAuthenticated(): boolean {
    return this.accessToken !== null && this.accessToken !== '';
  }

  login(username: string, password: string): Observable<any> {
    const user = this.mockUsers.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      const response = {
        accessToken: 'mock_access_token_' + Date.now(),
        refreshToken: 'mock_refresh_token_' + Date.now(),
        role: user.role,
        user: {
          username: user.username,
          email: user.email
        }
      };

      return of(response).pipe(
        delay(500),
        tap(res => {
          this.accessToken = res.accessToken;
          this.refreshToken = res.refreshToken;
          this.role = res.role;

          this.storageService.setToken(res.accessToken);
          this.storageService.setRefreshToken(res.refreshToken);
          this.storageService.setRole(res.role);
        })
      );
    }
    
    return throwError(() => new Error('Credenciales incorrectas')).pipe(delay(500));
  }

  refresh(): Observable<any> {
    const currentRefreshToken = this.refreshToken;
    
    if (!currentRefreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    const response = {
      accessToken: 'mock_access_token_refreshed_' + Date.now()
    };

    return of(response).pipe(
      delay(300),
      tap(res => {
        this.accessToken = res.accessToken;
        this.storageService.setToken(res.accessToken);
        console.log('🔄 Token refrescado');
      })
    );
  }

  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.role = null;

    this.storageService.clearAll();
  }
}

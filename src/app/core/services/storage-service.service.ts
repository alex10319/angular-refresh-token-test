import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private readonly token = 'auth_token';
  private readonly refreshToken = 'refresh_token';
  private readonly role = 'user_role';
  
  constructor() { }

  setToken(token: string): void{
    localStorage.setItem(this.token, token);
  }
  getToken(): string | null{
    return localStorage.getItem(this.token);
  }
  removeToken(): void{
    localStorage.removeItem(this.token);
  }
  setRefreshToken(refreshToken: string): void{
    localStorage.setItem(this.refreshToken, refreshToken);
  }
  getRefreshToken(): string | null{
    return localStorage.getItem(this.refreshToken);
  }
  removeRefreshToken(): void{
    localStorage.removeItem(this.refreshToken);
  }
  setRole(role: string): void{
    localStorage.setItem(this.role, role);
  }
  getRole(): string | null{
    return localStorage.getItem(this.role);
  }
  removeRole(): void{
    localStorage.removeItem(this.role);
  }
  clearAll(): void{
    this.removeToken();
    this.removeRefreshToken();
    this.removeRole();
  }
}

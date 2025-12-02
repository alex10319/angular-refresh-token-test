import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, switchMap, throwError } from 'rxjs';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getAccessToken();

  if (token && !req.url.includes('/login')) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError((error) => {
      if (error.status === 401 && authService.getRefreshToken()) {
        console.log('Token expirado (401)');
        
        return authService.refresh().pipe(
          switchMap(() => {
            const newToken = authService.getAccessToken();
            const clonedReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${newToken}`
              }
            });
            console.log('Refresh exitoso');
            return next(clonedReq);
          }),
          catchError((refreshError) => {
            console.error('Refresh token falló, cerrando sesión');
            authService.logout();
            router.navigate(['/public']);
            return throwError(() => refreshError);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
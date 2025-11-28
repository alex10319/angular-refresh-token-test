# Ejercicio Angular — Admin con Refresh Token

Tu tarea es implementar:

1. AuthGuard: protege la ruta /admin

2. RoleGuard: protege /admin/reports permitiendo solo rol "admin"

3. AuthInterceptor:
   - Adjuntar Authorization: Bearer <token>
   - Si hay 401 -> intentar /auth/refresh
   - Si el refresh funciona -> reintentar request
   - Si falla -> logout + redirección a /public

4. Implementar AuthService:
   - login (mock)
   - refresh (mock)
   - almacenamiento de tokens/roles

5. Aplicar los guards en app.routes.ts

No se permite usar NgModules, solo standalone components (Angular 15+).

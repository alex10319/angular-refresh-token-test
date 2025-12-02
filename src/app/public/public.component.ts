import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-public',
  template: `
    <h2>Página pública</h2>
    <p><strong>Autor:</strong> Kevin Antonio Magaña Monroy</p>
    <p>Esta pagina está centrada unicamente en funcionalidad, asi que no le implementé muchos estilos</p>
    <ul>
      <li>Permite autenticarse mediante un login ficticio (mock)</li>
      <li>Proteje las rutas del panel administrativo.</li>
      <li>Permite restringir rutas internas según rol de usuario.</li>
      <li>Inserta automáticamente tokens en los requests mediante un interceptor.</li>
      <li>Maneja la expiración del token mediante un refresh automático</li>
      <li>Si el refresh falla, cierre la sesión y redirija al usuario a /public.</li>
    </ul>
    <p>Inicia sesión con uno de estos usuarios:</p>
    <ul>
      <li>
      <strong>Rol admin:</strong><br>
      user: juanperez <br>
      password: 123</li>
      <br>
      <li><strong>Rol user:</strong><br>
      user: johndoe <br>
      password: 123</li>
    </ul>
    <a routerLink="/public/login">Iniciar sesión</a> | 
    <a routerLink="/admin">Ir a admin</a>
  `,
  imports: [RouterLink]
})
export class PublicComponent {}

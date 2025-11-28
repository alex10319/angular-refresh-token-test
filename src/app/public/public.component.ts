import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-public',
  template: `<h2>Página pública</h2>
             <a routerLink="/admin">Ir a admin</a>`,
  imports: [RouterLink]
})
export class PublicComponent {}

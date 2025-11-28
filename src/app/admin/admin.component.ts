import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin',
  template: `<h2>Admin</h2>
             <a routerLink="/admin/reports">Ver reportes</a>`,
  imports: [RouterLink]
})
export class AdminComponent {}

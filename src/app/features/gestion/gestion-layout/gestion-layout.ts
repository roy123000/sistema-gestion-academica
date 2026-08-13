import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-gestion-layout',
  imports: [
    RouterLink,
    RouterOutlet
  ],
  templateUrl: './gestion-layout.html',
  styleUrl: './gestion-layout.css'
})
export class GestionLayout {
}
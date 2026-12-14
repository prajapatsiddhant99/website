import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudioServiceStore } from '../../core/studio.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  username = 'admin';
  password = '';
  error = '';
  constructor(private store: StudioServiceStore, private router: Router) {
    if (this.store.isLoggedIn()) this.router.navigate(['/admin']);
  }
  login(): void {
    if (this.store.login(this.username, this.password)) this.router.navigate(['/admin']);
    else this.error = 'Incorrect username or password. Please try again.';
  }
}

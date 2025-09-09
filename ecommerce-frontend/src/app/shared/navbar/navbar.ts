import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { CommonModule } from '@angular/common';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import {
  FontAwesomeModule,
  FaIconLibrary,
} from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule, FontAwesomeModule],
  templateUrl: './navbar.html',
})
export class NavbarComponent {
  // FontAwesome user icon
  faUser = faUser;

  constructor(
    private authService: AuthService,
    private router: Router,
    private library: FaIconLibrary
  ) {
    // Add icons to library
    this.library.addIcons(faUser);
  }

  // Check login status
  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // Log out user and redirect to login
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

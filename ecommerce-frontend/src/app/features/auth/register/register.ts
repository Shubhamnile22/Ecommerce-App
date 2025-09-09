import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { AuthRoutingModule } from '../auth-routing-module';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, AuthRoutingModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['../auth-pages.css'],
})
export class RegisterComponent {
  registerForm;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.registerForm = this.fb.group({
      // Initialize form with validators
      email: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      const { email, password } = this.registerForm.value;
      if (email && password) {
        this.authService.register({ email, password }).subscribe({
          next: (res) => alert('User registered successfully!'),
          error: (err) => {
            console.error('Registration failed:', err);
            alert('Registration failed');
          },
        });
      }
    }
  }
}

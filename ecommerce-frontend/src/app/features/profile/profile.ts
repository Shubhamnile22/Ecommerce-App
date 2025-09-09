import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ProfileService, UserProfile } from './profile.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
  imports: [ReactiveFormsModule, CommonModule],
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;

  // Currently loaded user profile
  currentProfile!: UserProfile | null;

  loading = true;

  updating = false;

  constructor(
    private fb: FormBuilder,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {
    // Initialize form controls
    this.profileForm = this.fb.group({
      email: [''],
      username: [''],
      address: [''],
    });

    // Load user profile on init
    this.loadProfile();
  }

  // Fetch user profile from server
  loadProfile() {
    this.loading = true;
    this.profileService.getProfile().subscribe({
      next: (profile) => {
        this.currentProfile = profile;
        this.profileForm.patchValue({
          email: profile.email,
          username: profile.username,
          address: profile.address,
        });
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
      },
    });
  }

  // Submit updated profile to server
  onSubmit() {
    if (this.profileForm.invalid) return;
    this.updating = true;

    this.profileService.updateProfile(this.profileForm.value).subscribe({
      next: (updated) => {
        this.currentProfile = updated;
        this.updating = false;
      },
      error: (err) => {
        this.updating = false;
      },
    });
  }
}

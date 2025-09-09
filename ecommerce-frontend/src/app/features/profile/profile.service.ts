import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// User profile interface
export interface UserProfile {
  id: number;
  email: string;
  username?: string;
  address?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  // API endpoint for user profile
  private apiUrl = '/api/users/profile';

  constructor(private http: HttpClient) {}

  // Fetch current user profile
  getProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(this.apiUrl);
  }

  // Update user profile partially
  updateProfile(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.put<UserProfile>(this.apiUrl, data);
  }
}

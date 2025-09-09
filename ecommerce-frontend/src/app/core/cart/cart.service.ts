import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from './cart.types';

@Injectable({ providedIn: 'root' })
export class CartService {
  // Base URL for cart API endpoints
  private baseUrl = '/api/cart';

  constructor(private http: HttpClient) {}

  // Fetch the current user's cart
  getCart(): Observable<Cart> {
    return this.http.get<Cart>(this.baseUrl);
  }

  // Add a product to the cart with a specified quantity
  addItem(productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${this.baseUrl}/items`, {
      productId,
      quantity,
    });
  }

  // Update the quantity of an existing cart item
  updateItem(productId: number, quantity: number): Observable<Cart> {
    return this.http.patch<Cart>(`${this.baseUrl}/items/${productId}`, {
      quantity,
    });
  }

  // Remove an item from the cart
  removeItem(productId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.baseUrl}/items/${productId}`);
  }
}

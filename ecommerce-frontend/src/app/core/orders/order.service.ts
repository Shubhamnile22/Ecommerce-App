import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from './order.types';

@Injectable({ providedIn: 'root' })
export class OrderService {
  // Base URL for order-related API endpoints
  private base = '/api/orders';

  constructor(private http: HttpClient) {}

  // Create a new order
  createOrder(payload: {
    shippingAddress: string;
    paymentMethod: string;
  }): Observable<Order> {
    // Send POST request to create the order
    return this.http.post<Order>(this.base, payload);
  }

  // Get all orders for the logged-in user
  getOrders(): Observable<Order[]> {
    console.log('Fetching all orders for the current user');
    return this.http.get<Order[]>(this.base);
  }

  // Get details of a single order by ID
  getOrder(id: number): Observable<Order> {
    console.log('Fetching order with ID:', id);
    return this.http.get<Order>(`${this.base}/${id}`);
  }
}

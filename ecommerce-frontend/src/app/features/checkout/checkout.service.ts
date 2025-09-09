import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Order } from '../../core/orders/order.types';

export interface PlaceOrderDto {
  shippingAddress: string;
  paymentMethod: string;
  items: {
    productId: number;
    quantity: number;
    snapshotPrice: number;
  }[];
}

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private apiUrl = '/api/orders';

  constructor(private http: HttpClient) {}

  // Place a new order
  placeOrder(data: PlaceOrderDto): Observable<Order> {
    return this.http
      .post<Order>(this.apiUrl, data)
      .pipe(catchError(this.handleError));
  }

  // Get all orders for the current user
  getOrders(): Observable<Order[]> {
    return this.http
      .get<Order[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  // Get details of a single order by ID
  getOrderById(id: number): Observable<Order> {
    return this.http
      .get<Order>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Handle HTTP errors
  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(error.message || 'Server error'));
  }
}

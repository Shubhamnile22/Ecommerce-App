import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrderService } from '../../../core/orders/order.service';
import { Order } from '../../../core/orders/order.types';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-list.html',
})
export class OrderListComponent implements OnInit {
  // List of user orders
  orders: Order[] = [];

  // Loading and error states
  loading = true;
  error: string | null = null;

  constructor(private orderService: OrderService, private router: Router) {}

  // Fetch orders on component initialization
  ngOnInit(): void {
    this.orderService.getOrders().subscribe({
      next: (data) => {
        // Filter valid orders
        this.orders = data.filter((order) => order.id && order.id > 0);
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load orders';
        this.loading = false;
      },
    });
  }

  // Navigate to order detail page
  viewDetails(orderId: number) {
    if (!orderId || orderId <= 0) return;
    this.router.navigate(['/orders', orderId]);
  }
}

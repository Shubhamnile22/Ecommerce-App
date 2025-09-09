import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/orders/order.service';
import { Order } from '../../../core/orders/order.types';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-detail.html',
  styleUrls: ['./order-detail.css'],
})
export class OrderDetailComponent implements OnInit {
  // Currently loaded order
  order: Order | null = null;

  // Loading and error states
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  // Initialize component and fetch order based on route ID
  ngOnInit(): void {
    // Subscribe to route parameter changes
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      const id = Number(idParam);

      // Validate order ID
      if (isNaN(id) || id <= 0) {
        this.error = 'Invalid order ID';
        this.loading = false;
        return;
      }

      // Reset state before fetching
      this.order = null;
      this.error = null;
      this.loading = true;

      // Fetch order details from OrderService
      this.orderService.getOrder(id).subscribe({
        next: (data) => {
          this.order = data;
          this.loading = false;
          this.error = null;
        },
        error: (err) => {
          this.error = err.message || 'Failed to load order details';
          this.loading = false;
        },
      });
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/cart/cart.service';
import { Cart } from '../../core/cart/cart.types';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  loading = false;
  errorMsg = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.refresh();
  }

  /* Reload cart from server */
  refresh(): void {
    this.loading = true;
    this.cartService.getCart().subscribe({
      next: (c) => {
        this.cart = c;
        this.loading = false;
      },
      error: (err) => {
        this.errorMsg = 'Failed to load cart';
        console.error(err);
        this.loading = false;
      },
    });
  }

  /* Increase quantity by 1  */
  inc(productId: number, currentQty: number): void {
    this.cartService.updateItem(productId, currentQty + 1).subscribe({
      next: (c) => (this.cart = c),
      error: (err) => alert(err?.error?.message ?? 'Error updating quantity'),
    });
  }

  /* Decrease quantity by 1  */
  dec(productId: number, currentQty: number): void {
    const newQty = currentQty - 1;
    if (newQty <= 0) {
      this.remove(productId);
      return;
    }
    this.cartService.updateItem(productId, newQty).subscribe({
      next: (c) => (this.cart = c),
      error: (err) => alert(err?.error?.message ?? 'Error updating quantity'),
    });
  }

  /* Remove item entirely */
  remove(productId: number): void {
    this.cartService.removeItem(productId).subscribe({
      next: (c) => (this.cart = c),
      error: (err) => alert(err?.error?.message ?? 'Error removing item'),
    });
  }

  /* Calculate Total Price */
  total(): number {
    if (!this.cart) return 0;
    return this.cart.items.reduce(
      (sum, it) => sum + it.quantity * Number(it.snapshotPrice),
      0
    );
  }
}

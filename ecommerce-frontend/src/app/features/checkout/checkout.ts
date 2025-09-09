import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, firstValueFrom } from 'rxjs';
import { CartService } from '../../core/cart/cart.service';
import { CheckoutService } from '../../features/checkout/checkout.service';
import { Cart } from '../../core/cart/cart.types';
import { OrderService } from '../../core/orders/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
})
export class CheckoutComponent implements OnInit {
  // Observable of the current cart
  cart$!: Observable<Cart>;

  // Reactive form for shipping address and payment method
  form!: FormGroup;

  // Flag for form submission state
  submitting = false;

  // Messages for user feedback
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private checkoutService: CheckoutService,
    private router: Router
  ) {}

  // Initialize cart observable and reactive form
  ngOnInit(): void {
    this.cart$ = this.cartService.getCart();
    this.form = this.fb.group({
      shippingAddress: [''],
      paymentMethod: ['cod'],
    });
  }

  // Calculate total price of items in the cart
  getTotal(cart: Cart): number {
    return cart.items.reduce(
      (sum, item) => sum + Number(item.quantity) * Number(item.product.price),
      0
    );
  }

  // Submit order to backend
  async submit(): Promise<void> {
    if (this.form.invalid) return;
    this.submitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    try {
      const cart = await firstValueFrom(this.cart$);

      // Prepare payload for order creation
      const payload = {
        shippingAddress: this.form.value.shippingAddress,
        paymentMethod: this.form.value.paymentMethod,
        items: cart.items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          snapshotPrice: Number(item.product.price),
        })),
      };

      // Place order via CheckoutService
      const order = await firstValueFrom(
        this.checkoutService.placeOrder(payload)
      );

      this.successMessage = 'Order placed successfully!';
      this.submitting = false;

      // Redirect to order details page
      setTimeout(() => {
        this.router.navigate(['/orders', order.id]);
      }, 1500);
    } catch (err: any) {
      this.errorMessage = err?.error?.message ?? 'Failed to create order';
      this.submitting = false;
    }
  }
}

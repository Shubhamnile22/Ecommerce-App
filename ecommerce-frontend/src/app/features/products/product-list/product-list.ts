import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ProductService,
  Product,
} from '../../../core/auth/products/product.service';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../core/cart/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
})
export class ProductListComponent implements OnInit {
  // List of products to display
  products: Product[] = [];

  // Loading state
  loading = true;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  // Fetch all products on component init
  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
      },
    });
  }

  // Add a product to the cart
  addToCart(productId: number): void {
    this.cartService.addItem(productId, 1).subscribe({
      next: () => alert('Added to cart'),
      error: (err) => alert(err?.error?.message ?? 'Could not add to cart'),
    });
  }
}

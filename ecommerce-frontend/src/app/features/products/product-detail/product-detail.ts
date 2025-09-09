import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  ProductService,
  Product,
} from '../../../core/auth/products/product.service';
import { CartService } from '../../../core/cart/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css'],
})
export class ProductDetailComponent implements OnInit {
  // Current product to display
  product: Product | null = null;

  // Loading state
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  // Fetch product details on init
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
      },
    });
  }

  // Add product to cart
  addToCart(id: number): void {
    this.cartService.addItem(id, 1).subscribe({
      next: () => alert('Added to cart'),
      error: (err) => alert(err?.error?.message ?? 'Could not add to cart'),
    });
  }
}

import { Routes } from '@angular/router';
import { RegisterComponent } from './features/auth/register/register';
import { LoginComponent } from './features/auth/login/login';
import { ProfileComponent } from './features/profile/profile';
import { ProductDetailComponent } from './features/products/product-detail/product-detail';
import { ProductListComponent } from './features/products/product-list/product-list';
import { CartComponent } from './features/cart/cart';
import { CheckoutComponent } from './features/checkout/checkout';
import { OrderDetailComponent } from './features/orders/order-detail/order-detail';
import { OrderListComponent } from './features/orders/order-list/order-list';

export const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'orders/:id', component: OrderDetailComponent },
  {
    path: 'orders',
    component: OrderListComponent,
  },

  { path: '', redirectTo: 'products', pathMatch: 'full' },
];

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrdersRoutingModule } from './orders-routing-module';
import { OrderListComponent } from './order-list/order-list';
import { OrderDetailComponent } from './order-detail/order-detail';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    OrdersRoutingModule,
    OrderDetailComponent,
    OrderListComponent,
  ],
})
export class OrdersModule {}

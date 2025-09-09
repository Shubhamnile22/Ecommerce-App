import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { RouterModule } from '@angular/router';
import { RegisterComponent } from './register/register';
import { LoginComponent } from './login/login';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AuthRoutingModule,
    RouterModule,
    RegisterComponent,
    LoginComponent,
  ],
})
export class AuthModule {}

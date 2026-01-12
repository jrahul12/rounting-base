import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './component/navbar/navbar.component';
import { PostDashboardComponent } from './component/post-dashboard/post-dashboard.component';
import { UserDashboardComponent } from './component/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { AppRoutingModule } from './router/app-routing.module';
import { RouterLinkWithHref, RouterLinkActive, RouterOutlet } from "@angular/router";
import { HttpClientModule } from "@angular/common/http";
import { PostCardComponent } from './component/post-card/post-card.component';
import { UserCardComponent } from './component/user-card/user-card.component';
import { ProductCardComponent } from './component/product-card/product-card.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    PostDashboardComponent,
    UserDashboardComponent,
    ProductDashboardComponent,
    PostCardComponent,
    UserCardComponent,
    ProductCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterLinkWithHref,
    RouterLinkActive,
    RouterOutlet,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

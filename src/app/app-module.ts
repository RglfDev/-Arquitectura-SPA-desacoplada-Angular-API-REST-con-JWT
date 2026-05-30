import { NgModule, inject, provideBrowserGlobalErrorListeners, provideAppInitializer } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { firstValueFrom } from 'rxjs';

import { AppRoutingModule }  from './app-routing-module';
import { App }               from './app';
import { AuthService }       from './services/auth.service';
import { AuthInterceptor }   from './interceptors/auth.interceptor';

import { LayoutComponent }    from './components/layout/layout.component';
import { ProductsComponent }  from './components/products/products.component';
import { ApiTesterComponent } from './components/api-tester/api-tester.component';

@NgModule({
  declarations: [
    App,
    LayoutComponent,
    ProductsComponent,
    ApiTesterComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    AppRoutingModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),

    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },

    provideAppInitializer(() => {
      const auth = inject(AuthService);
      return firstValueFrom(auth.loadToken()).catch(() => undefined);
    }),
  ],
  bootstrap: [App],
})
export class AppModule {}

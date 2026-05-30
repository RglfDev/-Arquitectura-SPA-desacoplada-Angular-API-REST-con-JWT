import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent }    from './components/layout/layout.component';
import { ProductsComponent }  from './components/products/products.component';
import { ApiTesterComponent } from './components/api-tester/api-tester.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '',           redirectTo: 'products', pathMatch: 'full' },
      { path: 'products',   component: ProductsComponent },
      { path: 'api-tester', component: ApiTesterComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

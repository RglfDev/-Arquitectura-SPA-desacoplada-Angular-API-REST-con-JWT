import { Injectable, signal, computed } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ProductRepository } from '../repositories/product.repository';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private _products = signal<Product[]>([]);
  private _loading = signal(false);
  private _error = signal<string | null>(null);

  readonly products = this._products.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly productCount = computed(() => this._products().length);

  constructor(private repo: ProductRepository) {}

  loadProducts(): Observable<any> {
    this._loading.set(true);
    this._error.set(null);
    return this.repo.getAll().pipe(
      tap({
        next: (res) => {
          this._products.set(res.data);
          this._loading.set(false);
        },
        error: (err) => {
          this._error.set(err.message);
          this._loading.set(false);
        }
      })
    );
  }

  createProduct(product: Omit<Product, 'id' | 'createdAt'>): Observable<any> {
    this._loading.set(true);
    return this.repo.create(product).pipe(
      tap({
        next: (res) => {
          this._products.update(list => [...list, res.data]);
          this._loading.set(false);
        },
        error: (err) => {
          this._error.set(err.message);
          this._loading.set(false);
        }
      })
    );
  }

  updateProduct(id: number, product: Partial<Product>): Observable<any> {
    this._loading.set(true);
    return this.repo.update(id, product).pipe(
      tap({
        next: (res) => {
          this._products.update(list =>
            list.map(p => p.id === id ? res.data : p)
          );
          this._loading.set(false);
        },
        error: (err) => {
          this._error.set(err.message);
          this._loading.set(false);
        }
      })
    );
  }

  deleteProduct(id: number): Observable<any> {
    return this.repo.delete(id).pipe(
      tap({
        next: () => {
          this._products.update(list => list.filter(p => p.id !== id));
        },
        error: (err) => this._error.set(err.message)
      })
    );
  }
}

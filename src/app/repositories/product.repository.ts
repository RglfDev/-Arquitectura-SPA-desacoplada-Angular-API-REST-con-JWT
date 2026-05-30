import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BaseRepository } from './base.repository';
import { Product, ApiResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductRepository extends BaseRepository {
  private endpoint = `${this.baseUrl}/products`;

  constructor(http: HttpClient) {
    super(http);
  }

  getAll(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(this.endpoint)
      .pipe(catchError(this.handleError));
  }

  getById(id: number): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(`${this.endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  create(product: Omit<Product, 'id' | 'createdAt'>): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(this.endpoint, product)
      .pipe(catchError(this.handleError));
  }

  update(id: number, product: Partial<Product>): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(`${this.endpoint}/${id}`, product)
      .pipe(catchError(this.handleError));
  }

  delete(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }
}

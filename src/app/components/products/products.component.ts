import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { NotificationService } from '../../services/notification.service';
import { Product, PRODUCT_CATEGORIES } from '../../models/product.model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  standalone: false
})
export class ProductsComponent implements OnInit {
  categories = PRODUCT_CATEGORIES;

  searchTerm      = signal('');
  selected        = signal<Product | null>(null);   
  showModal       = signal(false);
  editingId       = signal<number | null>(null);
  confirmDeleteId = signal<number | null>(null);

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public productService: ProductService,
    private notify: NotificationService
  ) {
    this.form = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      category:    ['Electronics', Validators.required],
      price:       [0, [Validators.required, Validators.min(0)]],
      stock:       [0, [Validators.required, Validators.min(0)]],
      description: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.productService.loadProducts().subscribe({
      error: () => this.notify.error('Cannot reach API. Run the Express server.'),
    });
  }

  get filteredProducts(): Product[] {
    const q = this.searchTerm().toLowerCase();
    return this.productService.products().filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }

  viewDetails(p: Product) {
    this.selected.set(this.selected()?.id === p.id ? null : p);
  }

  openCreate() {
    this.editingId.set(null);
    this.form.reset({ category: 'Electronics', price: 0, stock: 0 });
    this.showModal.set(true);
  }

  openEdit(p: Product) {
    this.editingId.set(p.id!);
    this.form.patchValue(p);
    this.showModal.set(true);
  }

  closeModal() { this.showModal.set(false); }

  submit() {
    if (this.form.invalid) return;
    const id = this.editingId();

    const request$ = id
      ? this.productService.updateProduct(id, this.form.value)
      : this.productService.createProduct(this.form.value);

    request$.subscribe({
      next: (res) => {
        this.notify.success(id ? 'Product updated' : 'Product created');
        if (id) this.selected.set(res.data);   // refresh detail panel
        this.closeModal();
      },
      error: (e: Error) => this.notify.error(e.message),
    });
  }

  confirmDelete(id: number) { this.confirmDeleteId.set(id); }

  doDelete() {
    const id = this.confirmDeleteId();
    if (!id) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.notify.success('Product deleted');
        if (this.selected()?.id === id) this.selected.set(null);
        this.confirmDeleteId.set(null);
      },
      error: (e: Error) => this.notify.error(e.message),
    });
  }

  stockClass(stock: number): string {
    if (stock === 0) return 'stock-zero';
    if (stock < 10)  return 'stock-low';
    if (stock < 50)  return 'stock-mid';
    return 'stock-ok';
  }
}

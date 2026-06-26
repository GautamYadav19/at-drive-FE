import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe((res) => {
      this.products = res;
    });
  }

  editProduct(id?: string) {
    if (!id) return;

    this.router.navigate(['/edit', id]);
  }

  deleteProduct(id?: string) {
    if (!id) return;

    const confirmed = window.confirm(
      'Are you sure you want to delete this product?',
    );

    if (!confirmed) return;

    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}

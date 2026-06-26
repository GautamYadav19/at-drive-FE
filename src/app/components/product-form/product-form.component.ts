import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent {
  productForm!: FormGroup;

  productId!: string;

  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private service: ProductService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', Validators.required],
      description: ['', Validators.required],
    });

    this.productId = this.route.snapshot.params['id'];

    if (this.productId) {
      this.isEditMode = true;

      this.service.getProductById(this.productId).subscribe((product) => {
        this.productForm.patchValue(product);
      });
    }
  }



  

  submit() {
    if (this.productForm.invalid) return;

    if (this.isEditMode) {
      this.service
        .updateProduct(this.productId, this.productForm.value)
        .subscribe(() => {
          this.router.navigate(['/']);
        });
    } else {
      this.service.createProduct(this.productForm.value).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
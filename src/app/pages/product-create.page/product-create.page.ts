import { Component, inject, signal } from '@angular/core';
import { ProductDetailsDto } from '../../models/product.model';
import { form, FormField, min, minLength, required } from '@angular/forms/signals';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';

@Component({
    imports: [FormField],
    selector: 'app-product-create',
    styleUrl: './product-create.page.scss',
    templateUrl: './product-create.page.html',
})
export class ProductCreatePage {
    protected readonly _productService: ProductService = inject(ProductService);
    protected readonly _router: Router = inject(Router);

    productCreate = signal<ProductDetailsDto>({
        id: 0,
        name: '',
        price: 0,
        description: '',
        imageUrl:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIJE4PdxFQeKZuLOPJIXRh04kTIeMV2Vigz-1cl8-Nsxe20pV3KJAC7V8&s=10',
    });

    formCreateProduct = form(this.productCreate, (model) => {
        required(model.name, { message: 'Name is required' });
        minLength(model.name, 3, { message: 'Product name must be bigger than 3' });
        min(model.price, 0, { message: 'Price must be positive (or null)'})
    });


    submitFormCreateProduct($event: Event) {
        ($event as SubmitEvent).preventDefault();

        if (this.formCreateProduct().invalid()) {
            return;
        }

        this._productService.add(this.productCreate());
        this._router.navigate(['/']);
    }
}

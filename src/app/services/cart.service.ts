import { inject, Service, Signal, signal, WritableSignal } from '@angular/core';
import { ProductIndexDto } from '../models/product.model';
import { ProductService } from './product.service';

@Service()
export class CartService {
  private readonly _productService: ProductService = inject(ProductService);
  private readonly _cartItems: WritableSignal<ProductIndexDto[]> = signal([]);

  addToCart(id: number) {
    let product : Signal<ProductIndexDto> = this._productService.findById(id)
    console.log(product());
    // this._cartItems.update((c) => [...c, { product: {}, quantity: 1 }]);
  }
}

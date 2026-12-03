import { computed, inject, Service, Signal, signal, WritableSignal } from '@angular/core';
import { ProductIndexDto } from '../models/product.model';
import { ProductService } from './product.service';
import { CartItem } from '../models/cart.model';

@Service()
class CartService {
  private readonly _productService: ProductService = inject(ProductService);
  private readonly _cartItems: WritableSignal<CartItem[]> = signal([]);

  public readonly items_count: Signal<number> = computed((): number =>
    this._cartItems()
      .map(cartItem => cartItem.quantity)
      .reduce((a, b) => a + b, 0)
  );

  addToCart(id: number) {
    const product : Signal<ProductIndexDto> = this._productService.findById(id)

    this._cartItems.update((items) => {
      if(items.some(item => item.product.id === id)) {
        return items.map(item =>
          item.product.id === id ? {...item, quantity: item.quantity + 1 } : item
        );
      }
      else {
        return [...items, {
          product: product(),
          quantity: 1
        }];
      }
    })

  }
}

export default CartService;

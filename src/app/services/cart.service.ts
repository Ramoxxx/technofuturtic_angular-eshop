import { Service } from '@angular/core';

@Service()
export class CartService {

    addToCart(id: number) {
      console.log("addToCart", id);
    }
}

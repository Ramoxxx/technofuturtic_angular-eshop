import { Component, inject, input, InputSignal, OnInit, signal, Signal, WritableSignal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductDetailsDto } from '../../models/product.model';
import { Router, RouterLink } from '@angular/router';
import { MoneyPipe } from '../../pipes/money-pipe/money-pipe';
import { DialogComponent } from '../../components/dialog.component/dialog.component';
import { CartService } from '../../services/cart.service';

@Component({
  imports: [RouterLink, MoneyPipe, DialogComponent],
  styleUrl: './product-details.page.scss',
  templateUrl: './product-details.page.html',
})
export class ProductDetailsPage implements OnInit{

  id: InputSignal<string> = input.required<string>();

  private readonly _productService : ProductService = inject(ProductService);
  private readonly _cartService : CartService = inject(CartService);
  private readonly _router: Router = inject(Router);
  product!: Signal<ProductDetailsDto>;
  askDelete: WritableSignal<boolean> = signal(false);

  ngOnInit(): void {
    this.product = this._productService.findById(+this.id())
  }

  askDeletion(): void {
    this.askDelete.set(true);
  }

  addToCart(): void {
    this._cartService.addToCart(+this.id())
  }



  handleConfirm(confirm: boolean): void {
    if(confirm) {
      this._productService.delete(+this.id())
      this._router.navigate(['/product']);
    }
    else {
      this.askDelete.set(false);
    }
  }
}

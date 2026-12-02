import { Component, input, signal, WritableSignal } from '@angular/core';
import { ProductIndexDto } from '../../models/product.model';
import { MoneyPipe } from '../../pipes/money-pipe/money-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MoneyPipe, RouterLink],
  selector: 'app-product-card',
  styleUrl: './product-card.component.scss',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  product = input.required<ProductIndexDto>()
  askDelete : WritableSignal<boolean> = signal(false);
}

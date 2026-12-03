import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import CartService from './services/cart.service';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular Game Shop');
  protected readonly footer_title: WritableSignal<string> = signal('Technofutur TIC');

  private readonly _cartService: CartService = inject(CartService);
}

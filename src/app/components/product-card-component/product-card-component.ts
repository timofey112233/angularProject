import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-product-card-component',
  standalone: true,
  imports: [],
  templateUrl: './product-card-component.html',
  styleUrl: './product-card-component.scss',
})
export class ProductCardComponent {
  name = input.required<string>();
  price = input.required<number>();
  quantity = input.required<number>();

  removeProduct = output<number>();
  remove() { this.removeProduct.emit(1); }
}
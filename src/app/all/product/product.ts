import { CurrencyPipe, DecimalPipe, JsonPipe, KeyValuePipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Product } from '../services/product';

export interface ProductInterface {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, SlicePipe, DecimalPipe, PercentPipe, CurrencyPipe, KeyValuePipe, JsonPipe],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class ProductComponent {
  title: string = 'Phone';
  price: number = 2800;
  isAvailable: boolean = true;
  description: string = "aaaaa bbbbb ccccc ddddd";
  money: number = 2500.5678;
  per: number = 0.1567;

  products = [
    'Phone',
    'Laptop',
    'Tablet',
    'Display'
  ];

  pr = {
    id: 1,
    name: 'Laptop',
    price: 2500
  }

  user = {
    name: 'Tim',
    age: 17,
    role: 'Admin'
  }
}
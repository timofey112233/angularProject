import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './all/header/header';
import { Student } from './all/student/student';
import { ProductComponent } from './all/product/product';
import { Counter } from './all/counter/counter';
import { User } from './all/user/user';
import { ProductCardComponent } from './components/product-card-component/product-card-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Student, ProductComponent, Counter, User, ProductCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angularProject');
}

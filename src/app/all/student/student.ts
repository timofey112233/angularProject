import { Component } from '@angular/core';

interface StudentInterface {
  readonly id: number;
  name: string;
  age: number;
  email?: string;
}

const students: StudentInterface[] = [
  {
    id: 1,
    name: 'Alex',
    age: 15
  },
  {
    id: 2,
    name: 'John',
    age: 14
  },
  {
    id: 3,
    name: 'Maria',
    age: 16
  }
];

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student {
  name: string = "Alex";
  age: number = 15;
  grade: number = 9;
  isActive: boolean = true;

  getInfo(): string { return `Student: ${this.name}, age: ${this.age}`; }
  increaseAge(): void { this.age++; }
  showMassage(): void { console.log('Hello, student'); }
}
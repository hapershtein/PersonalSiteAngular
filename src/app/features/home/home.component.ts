import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  highlights = [
    'Electrical Engineering',
    'Software Development',
    'Aviation Systems',
    'Full-Stack Development'
  ];
}

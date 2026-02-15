import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear = new Date().getFullYear();

  socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/your-profile',
      icon: 'work'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/your-username',
      icon: 'code'
    },
    {
      name: 'Email',
      url: 'mailto:your.email@example.com',
      icon: 'email'
    }
  ];
}

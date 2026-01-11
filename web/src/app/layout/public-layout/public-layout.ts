import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ThemeToggle } from '../../shared/components/theme-toggle/theme-toggle';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, ThemeToggle],
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.scss',
})
export class PublicLayout {
// 1. Create a signal for the menu state
isMobileMenuOpen = signal(false);

// 2. Toggle function
toggleMobileMenu() {
  this.isMobileMenuOpen.update(value => !value);
}

// 3. Close function (used when a link is clicked)
closeMobileMenu() {
  this.isMobileMenuOpen.set(false);
}
}

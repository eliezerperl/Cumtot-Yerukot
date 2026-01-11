import { Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { ThemeToggle } from '../../shared/components/theme-toggle/theme-toggle';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SHARED_IMPORTS, ThemeToggle],
  templateUrl: './navbar.html'
})
export class Navbar {
  transloco = inject(TranslocoService);
  document = inject(DOCUMENT);

  // --- Logic Moved from Public Layout ---
  isMobileMenuOpen = signal(false);
  isDropdownOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  toggleDropdown() {
    this.isDropdownOpen.update(v => !v);
  }

  closeDropdown() {
    this.isDropdownOpen.set(false);
  }

  toggleLanguage() {
    const currentLang = this.transloco.getActiveLang();
    const newLang = currentLang === 'en' ? 'he' : 'en';
    this.transloco.setActiveLang(newLang);

    const htmlTag = this.document.documentElement;
    if (newLang === 'he') {
      htmlTag.setAttribute('dir', 'rtl');
      htmlTag.setAttribute('lang', 'he');
    } else {
      htmlTag.setAttribute('dir', 'ltr');
      htmlTag.setAttribute('lang', 'en');
    }
  }
}
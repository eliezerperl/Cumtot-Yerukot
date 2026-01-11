import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { ThemeToggle } from '../../shared/components/theme-toggle/theme-toggle';
import { TranslocoService } from '@jsverse/transloco';
import { SHARED_IMPORTS } from '../../shared/shared.imports';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [SHARED_IMPORTS, ThemeToggle],
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.scss',
})
export class PublicLayout {
  transloco = inject(TranslocoService);
  document = inject(DOCUMENT);
  // 1. Create a signal for the menu state
  isMobileMenuOpen = signal(false);

  // 2. Toggle function
  toggleMobileMenu() {
    this.isMobileMenuOpen.update((value) => !value);
  }

  // 3. Close function (used when a link is clicked)
  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  toggleLanguage() {
    const currentLang = this.transloco.getActiveLang();
    const newLang = currentLang === 'en' ? 'he' : 'en';

    // 1. Tell Transloco to switch text
    this.transloco.setActiveLang(newLang);

    // 2. Tell the Browser to flip direction (RTL/LTR)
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

import { Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common'; // Added CommonModule for ngClass/ngIf
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { ThemeToggle } from '../../shared/components/theme-toggle/theme-toggle';

interface NavItem {
  titleKey: string;
  link?: string;
  exact?: boolean;
  iconPath?: string; // For the SVG icon
  children?: { titleKey: string; link: string }[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SHARED_IMPORTS, ThemeToggle],
  templateUrl: './navbar.html'
})
export class Navbar {
  transloco = inject(TranslocoService);
  document = inject(DOCUMENT);

  isMobileMenuOpen = signal(false);

  // Track specific open dropdown (optional, mostly for mobile or click interactions)
  activeDropdown = signal<string | null>(null);

  navItems: NavItem[] = [
    // {
    //   titleKey: 'NAV.HOME',
    //   link: '/',
    //   exact: true,
    //   iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
    // },
    {
      titleKey: 'NAV.ASSOCIATION',
      children: [
        { titleKey: 'NAV.CHAIRMAN', link: '/association/chairman' },
        { titleKey: 'NAV.ACTIVITY', link: '/association/activity' },
        { titleKey: 'NAV.NEWS', link: '/association/news' },
      ]
    },
    {
      titleKey: 'NAV.BORDER_POLICE',
      children: [
        { titleKey: 'NAV.INFO', link: '/border-police/info' },
        { titleKey: 'NAV.NEWS', link: '/border-police/news' },
      ]
    },
    {
      titleKey: 'NAV.HERITAGE',
      children: [
        { titleKey: 'NAV.EVENTS', link: '/heritage/events' },
        { titleKey: 'NAV.HALL_OF_HEROES', link: '/heritage/hall-of-heros' },
        { titleKey: 'NAV.NEWS', link: '/heritage/news' },
      ]
    },
    // {
    //   titleKey: '',
    //   link: '/search',
    //   iconPath: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'
    // },

    {
      titleKey: 'NAV.CONTACT',
      link: '/contact',
      iconPath: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
    }
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  toggleDropdown(titleKey: string) {
    this.activeDropdown.update(v => v === titleKey ? null : titleKey);
  }

  closeDropdown() {
    this.activeDropdown.set(null);
  }

  toggleLanguage() {
    const currentLang = this.transloco.getActiveLang();
    const newLang = currentLang === 'en' ? 'he' : 'en';
    this.transloco.setActiveLang(newLang);
    const htmlTag = this.document.documentElement;
    htmlTag.setAttribute('dir', newLang === 'he' ? 'rtl' : 'ltr');
    htmlTag.setAttribute('lang', newLang);
  }
}
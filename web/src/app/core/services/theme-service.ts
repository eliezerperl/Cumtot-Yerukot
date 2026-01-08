import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // We use a Signal to track the state (Easy to use in templates)
  darkMode = signal<boolean>(false);

  constructor() {
    this.initializeTheme();
  }

  private initializeTheme() {
    // 1. Check if user previously saved a preference
    const savedTheme = localStorage.getItem('theme');

    // 2. Check if their computer OS is set to Dark Mode
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // 3. Decide: If saved 'dark' OR (no save AND system is dark)
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      this.enableDark();
    } else {
      this.enableLight();
    }
  }

  toggle() {
    if (this.darkMode()) {
      this.enableLight();
    } else {
      this.enableDark();
    }
  }

  private enableDark() {
    this.darkMode.set(true);
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }

  private enableLight() {
    this.darkMode.set(false);
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}
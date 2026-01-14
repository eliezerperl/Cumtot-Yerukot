import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared.imports';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  navItems = [
    // 1. Info Block: About the Association
    {
      titleKey: 'NAV.ASSOCIATION',
      descKey: 'HOME.ABOUT_ASSOCIATION_DESC',
      link: '/association/activity',
      color: 'from-blue-500/20'
    },
    // 2. Info Block: The Border Police (Green for Green Beret)
    {
      titleKey: 'NAV.BORDER_POLICE',
      descKey: 'HOME.BORDER_POLICE_DESC',
      link: '/border-police',
      color: 'from-green-500/20'
    },
    // 3. Info Block: Heritage & Museum
    {
      titleKey: 'NAV.HERITAGE',
      descKey: 'HOME.HERITAGE_DESC',
      link: '/heritage',
      color: 'from-amber-500/20'
    },
    // 4. Sign Up
    {
      titleKey: 'NAV.SIGN_UP',
      descKey: 'HOME.ACTION_SIGN_UP_DESC',
      link: '/signup',
      color: 'from-indigo-500/20'
    },
    // 5. Donate to the Cause
    {
      titleKey: 'NAV.DONATE',
      descKey: 'HOME.ACTION_DONATE_DESC',
      link: '/donate',
      color: 'from-red-500/20'
    },
    // 6. Contact
    {
      titleKey: 'NAV.CONTACT',
      descKey: 'HOME.ACTION_CONTACT_DESC',
      link: '/contact',
      color: 'from-teal-500/20'
    }
  ];

}

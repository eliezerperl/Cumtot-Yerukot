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
    {
      titleKey: 'NAV.HALL_OF_HEROES',
      descKey: 'HOME.ACTION_SEARCH_DESC',
      link: '/search',
      color: 'from-green-500/20' // Green gradient
    },
    {
      titleKey: 'NAV.HERITAGE',
      descKey: 'HERITAGE.TAGLINE',
      link: '/heritage',
      color: 'from-amber-500/20' // Orange/Gold gradient
    },
    {
      titleKey: 'NAV.CHAIRMAN',
      descKey: 'NAV.ASSOCIATION',
      link: '/chairman',
      color: 'from-blue-500/20'
    },
    {
      titleKey: 'NAV.ACTIVITY',
      descKey: 'NAV.ASSOCIATION',
      link: '/activity',
      color: 'from-indigo-500/20'
    },
    {
      titleKey: 'NAV.EVENTS',
      descKey: 'NAV.ASSOCIATION',
      link: '/events',
      color: 'from-pink-500/20'
    },
    {
      titleKey: 'NAV.CONTACT',
      descKey: 'FOOTER.LINK_CONTACT',
      link: '/contact',
      color: 'from-teal-500/20'
    },
    {
      titleKey: 'NAV.DONATE',
      descKey: 'HOME.ACTION_DONATE_DESC',
      link: '/donate', 
      color: 'from-red-500/20'
    }
  ];

}

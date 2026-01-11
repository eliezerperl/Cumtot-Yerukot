import { Component, Input } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared.imports';

@Component({
  selector: 'app-soldier-card',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './soldier-card.html',
})
export class SoldierCard {
  @Input() soldier: any;
}

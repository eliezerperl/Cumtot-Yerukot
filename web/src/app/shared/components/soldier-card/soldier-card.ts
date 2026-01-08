import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-soldier-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './soldier-card.html'
})
export class SoldierCard {
  @Input() soldier: any;
}
import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared.imports';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}

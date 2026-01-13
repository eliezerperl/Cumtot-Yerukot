import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SHARED_IMPORTS } from '../../shared.imports'; // Assuming you have this

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, SHARED_IMPORTS],
  templateUrl: './not-found.html'
})
export class NotFound {}
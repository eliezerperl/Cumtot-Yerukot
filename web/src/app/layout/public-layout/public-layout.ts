import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Only needs Router for the outlet
import { Navbar } from '../navbar/navbar';      // Import the new Navbar
import { Footer } from '../footer/footer';      // Import the new Footer

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterModule, Navbar, Footer], // Add them to imports
  templateUrl: './public-layout.html'
})
export class PublicLayout {}
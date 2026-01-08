import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SoldierCard } from '../../../shared/components/soldier-card/soldier-card';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, SoldierCard],
  templateUrl: './search.html'
})
export class Search {
  searchTerm: string = '';
  selectedUnit: string = 'All';

  // Dummy Data
  soldiers = [
    { id: 1, firstName: 'David', lastName: 'Cohen', rank: 'St.-Sgt.', unit: 'Yamas', photoUrl: '', story: 'David was the heart of his team, always smiling...' },
    { id: 2, firstName: 'Sarah', lastName: 'Levi', rank: 'Supt.', unit: 'Magav Jerusalem', photoUrl: '', story: 'Sarah defended the gates of the Old City...' },
    { id: 3, firstName: 'Yossi', lastName: 'Amar', rank: 'Ch. Supt.', unit: 'Matilan', photoUrl: '', story: 'Yossi served for 20 years with distinction...' },
    { id: 4, firstName: 'Noa', lastName: 'Gabay', rank: 'St.-Sgt.', unit: 'Magav South', photoUrl: '', story: 'Noa saved her friends during the operation...' },
  ];

  get filteredSoldiers() {
    return this.soldiers.filter(s => {
      const matchesSearch = (s.firstName + ' ' + s.lastName).toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesUnit = this.selectedUnit === 'All' || s.unit === this.selectedUnit;
      return matchesSearch && matchesUnit;
    });
  }
}
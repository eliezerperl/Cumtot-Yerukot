import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SoldierCard } from '../../../shared/components/soldier-card/soldier-card';
import { SHARED_IMPORTS } from '../../../shared/shared.imports';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [SHARED_IMPORTS, FormsModule, SoldierCard],
  templateUrl: './search.html',
})
export class Search {
  searchTerm: string = '';
  selectedUnit: string = 'All';

  // Dummy Data
  soldiers = [
    {
      id: 1,
      firstName: 'א',
      lastName: 'א',
      rank: 'סמ״ר',
      unit: 'ימ״ס',
      photoUrl: '',
      story: 'סיפורו',
    },
    {
      id: 2,
      firstName: 'א',
      lastName: 'א',
      rank: 'רפ״ק',
      unit: 'מג״ב ירושלים',
      photoUrl: '',
      story: 'סיפורו',
    },
    {
      id: 3,
      firstName: 'א',
      lastName: 'א',
      rank: 'סנ״צ',
      unit: 'מתיל״ן',
      photoUrl: '',
      story: 'סיפורו',
    },
    {
      id: 4,
      firstName: 'א',
      lastName: 'א',
      rank: 'סמ״ר',
      unit: 'מג״ב דרום',
      photoUrl: '',
      story: 'סיפורו',
    },
  ];

  get uniqueUnits(): string[] {
    // 1. Map: Get just the unit names (['ימ״ס', 'מג״ב ירושלים', ...])
    // 2. Set: Removes duplicates
    // 3. [...]: Converts it back to an array
    return [...new Set(this.soldiers.map(s => s.unit))];
  }

  get filteredSoldiers() {
    return this.soldiers.filter((s) => {
      const matchesSearch = (s.firstName + ' ' + s.lastName)
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase());
      const matchesUnit =
        this.selectedUnit === 'All' || s.unit === this.selectedUnit;
      return matchesSearch && matchesUnit;
    });
  }
}

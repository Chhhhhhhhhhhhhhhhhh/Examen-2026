import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css'],
})
export class SearchBarComponent {
  titleQuery = '';
  yearQuery = '';

  @Output() search = new EventEmitter<{ title: string; year: string }>();

  onSearchChange() {
    this.search.emit({
      title: this.titleQuery,
      year: this.yearQuery
    });
  }

  onClear() {
    this.titleQuery = '';
    this.yearQuery = '';
    this.onSearchChange();
  }
}

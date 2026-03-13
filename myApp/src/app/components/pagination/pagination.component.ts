import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonButton } from  '@ionic/angular/standalone';
@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule,IonButton],
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent {

  @Input() page = 0;
  @Input() totalPages = 0;

  @Output() pageChange = new EventEmitter<number>();

  pages: (number | string)[] = [];

  ngOnChanges() {
    this.buildPages();
  }

  buildPages() {
    const pages: (number | string)[] = [];
    const current = this.page;
    const total = this.totalPages;

    if (total <= 7) {
      for (let i = 0; i < total; i++) pages.push(i);
    } else {
      pages.push(0);

      if (current > 3) pages.push('...');

      const start = Math.max(1, current - 1);
      const end = Math.min(total - 2, current + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (current < total - 4) pages.push('...');

      pages.push(total - 1);
    }

    this.pages = pages;
  }

  goTo(p: number | string) {
    if (typeof p === 'number') {
      this.pageChange.emit(p);
    }
  }

  prev() {
    if (this.page > 0) {
      this.pageChange.emit(this.page - 1);
    }
  }

  next() {
    if (this.page < this.totalPages - 1) {
      this.pageChange.emit(this.page + 1);
    }
  }
  displayPage(p: number | string): string {
  if (typeof p === 'number') {
    return String(p + 1);
  }
  return '...';
}

}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css'],
})
export class BookDetailsComponent implements OnInit {

  book: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: BookService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.getBookById(id).subscribe(data => {
        this.book = data;
        // Mocking subjects for visual demonstration if missing
        if (!this.book.subjects) {
          this.book.subjects = ['Computing', 'Technology', 'Modern Web', 'Design'];
        }
      });
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }
}

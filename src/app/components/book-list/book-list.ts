import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book.service';
import { WishlistService } from '../../services/wishlist.service';
import { SearchBarComponent } from '../search-bar/search-bar';
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, SearchBarComponent],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
})
export class BookListComponent implements OnInit {
  books: any[] = [];
  filteredBooks: any[] = [];
  selectedBook: any = null;
  isLoading = true;
  isLoadingDetails = false;
  errorMessage = '';

  constructor(
    private bookService: BookService,
    private wishlistService: WishlistService
  ) { }

  ngOnInit(): void {
    this.fetchBooks();
  }

  fetchBooks() {
    this.isLoading = true;
    this.errorMessage = '';

    // Timeout after 10 seconds
    this.bookService.getBooksList()
      .pipe(timeout(10000))
      .subscribe({
        next: (data) => {
          this.books = data.works || [];
          this.filteredBooks = [...this.books];
          this.isLoading = false;
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = 'Failed to load books. Please check your connection or try again.';
          console.error(err);
        }
      });
  }

  onSearch(filter: { title: string; year: string }) {
    if (!filter.title && !filter.year) {
      this.filteredBooks = [...this.books];
      return;
    }

    const titleQ = filter.title.toLowerCase();
    const yearQ = filter.year.toString();

    this.filteredBooks = this.books.filter((book) => {
      const titleMatch = !titleQ || book.title.toLowerCase().includes(titleQ);
      const yearMatch = !yearQ || (book.first_publish_year && book.first_publish_year.toString().includes(yearQ));
      return titleMatch && yearMatch;
    });
  }

  openBook(book: any) {
    this.selectedBook = book;
    this.isLoadingDetails = true;

    // Fetch full details
    const id = book.key.replace('/works/', '');
    this.bookService.getBookById(id).subscribe({
      next: (details) => {
        this.selectedBook = { ...this.selectedBook, ...details };
        // Add fake subjects if missing for demo
        if (!this.selectedBook.subjects) {
          this.selectedBook.subjects = ['Fiction', 'Technology', 'Science', 'Modern Art'];
        }
        this.isLoadingDetails = false;
      },
      error: () => {
        this.isLoadingDetails = false;
      }
    });
  }

  closeModal() {
    this.selectedBook = null;
  }

  toggleWishlist(book: any, event: Event) {
    event.stopPropagation();
    if (this.wishlistService.isInWishlist(book.key)) {
      this.wishlistService.removeFromWishlist(book.key);
    } else {
      this.wishlistService.addToWishlist(book);
    }
  }

  isInWishlist(bookKey: string): boolean {
    return this.wishlistService.isInWishlist(bookKey);
  }

  cover(id: number) {
    return id
      ? `https://covers.openlibrary.org/b/id/${id}-M.jpg`
      : 'https://via.placeholder.com/150';
  }

  // Helper for modal cover (High Res)
  largeCover(id: number) {
    return id
      ? `https://covers.openlibrary.org/b/id/${id}-L.jpg`
      : 'https://via.placeholder.com/300';
  }
}


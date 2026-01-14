import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private wishlistSubject = new BehaviorSubject<any[]>(this.loadWishlist());
  public wishlist$ = this.wishlistSubject.asObservable();

  constructor() { }

  private loadWishlist(): any[] {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  }

  private saveWishlist(wishlist: any[]): void {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    this.wishlistSubject.next(wishlist);
  }

  addToWishlist(book: any): void {
    const current = this.wishlistSubject.value;
    // Check if book already exists
    const exists = current.some(b => b.key === book.key);
    if (!exists) {
      const updated = [...current, book];
      this.saveWishlist(updated);
    }
  }

  removeFromWishlist(bookKey: string): void {
    const current = this.wishlistSubject.value;
    const updated = current.filter(b => b.key !== bookKey);
    this.saveWishlist(updated);
  }

  isInWishlist(bookKey: string): boolean {
    return this.wishlistSubject.value.some(b => b.key === bookKey);
  }

  getWishlist(): any[] {
    return this.wishlistSubject.value;
  }

  clearWishlist(): void {
    this.saveWishlist([]);
  }
}

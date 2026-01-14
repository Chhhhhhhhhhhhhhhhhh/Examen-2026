import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-head-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './head-bar.html',
  styleUrls: ['./head-bar.css'],
})
export class HeadBarComponent implements OnInit {
  showContactModal = false;
  showSignInModal = false;
  showWishlistModal = false;
  
  wishlist$!: Observable<any[]>;
  
  signInForm = {
    email: '',
    password: ''
  };
  
  constructor(public wishlistService: WishlistService) { }

  ngOnInit() {
    this.wishlist$ = this.wishlistService.wishlist$;
  }
  
  openContactModal() {
    this.showContactModal = true;
    document.body.style.overflow = 'hidden';
  }
  
  closeContactModal() {
    this.showContactModal = false;
    document.body.style.overflow = 'auto';
  }
  
  openSignInModal() {
    this.showSignInModal = true;
    document.body.style.overflow = 'hidden';
  }
  
  closeSignInModal() {
    this.showSignInModal = false;
    document.body.style.overflow = 'auto';
  }
  
  openWishlistModal() {
    this.showWishlistModal = true;
    document.body.style.overflow = 'hidden';
  }
  
  closeWishlistModal() {
    this.showWishlistModal = false;
    document.body.style.overflow = 'auto';
  }
  
  removeFromWishlist(bookKey: string) {
    this.wishlistService.removeFromWishlist(bookKey);
  }
  
  clearWishlist() {
    if (confirm('Are you sure you want to clear your entire wish list?')) {
      this.wishlistService.clearWishlist();
    }
  }
  
  handleSignIn() {
    if (this.signInForm.email && this.signInForm.password) {
      console.log('Sign in attempt:', this.signInForm);
      alert(`Welcome back! Signed in as ${this.signInForm.email}`);
      this.signInForm = { email: '', password: '' };
      this.closeSignInModal();
    }
  }
  
  getCover(id: number): string {
    return id
      ? `https://covers.openlibrary.org/b/id/${id}-M.jpg`
      : 'https://via.placeholder.com/150';
  }
}


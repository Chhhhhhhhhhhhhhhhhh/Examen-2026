import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private subjectUrl = 'https://openlibrary.org/subjects/sci-fi.json?limit=20';
  private worksBaseUrl = 'https://openlibrary.org/works';
  private searchUrl = 'https://openlibrary.org/search.json';

  constructor(private http: HttpClient) { }

  getBooksList(): Observable<any> {
    return this.http.get<any>(this.subjectUrl);
  }

  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.worksBaseUrl}/${id}.json`);
  }

  searchBooksByTitle(title: string): Observable<any> {
    return this.http.get<any>(
      `${this.searchUrl}?title=${encodeURIComponent(title)}&subject=computers`
    );
  }

  searchBooksByFirstPublishYear(year: number): Observable<any> {
    return this.http.get<any>(
      `${this.searchUrl}?subject=computers&first_publish_year=${year}`
    );
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Books } from '../_model/books'
import { BooksService } from '../_service/books.service';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent implements OnInit {

  books: Books[] = [];
  loading = false;
  errorMessage = '';

  constructor(private booksService: BooksService,
    private router: Router) { }

  ngOnInit(): void {
    this.getBooks();
  }

  getBooks() {
    this.loading = true;
    this.errorMessage = '';
    this.booksService.getBooksList().subscribe({
      next: (data) => {
        this.books = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.errorMessage = 'Le serveur est injoignable. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Erreur ' + err.status + ' lors du chargement des livres.';
        }
      }
    });
  }

  updateBook(bookId: number) {
    this.router.navigate(['update-book', bookId]);
  }

  deleteBook(bookId: number) {
    if (!confirm('Voulez-vous vraiment supprimer ce livre ? Cette action est irréversible.')) {
      return;
    }
    this.booksService.deleteBook(bookId).subscribe({
      next: () => {
        this.getBooks();
      },
      error: (err) => {
        if (err.status === 0) {
          this.errorMessage = 'Le serveur est injoignable. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Erreur lors de la suppression du livre.';
        }
      }
    });
  }

  bookDetails(bookId: number) {
    this.router.navigate(['book-details', bookId]);
  }

}

import { Component, OnInit } from '@angular/core';
import { Books } from '../_model/books';
import { Borrow } from '../_model/borrow';
import { BooksService } from '../_service/books.service';
import { BorrowService } from '../_service/borrow.service';
import { ReservationService } from '../_service/reservation.service';
import { UserAuthService } from '../_service/user-auth.service';

@Component({
  selector: 'app-borrow-book',
  templateUrl: './borrow-book.component.html',
  styleUrls: ['./borrow-book.component.css']
})
export class BorrowBookComponent implements OnInit {

  books: Books[] = [];
  userId = this.userAuthService.getUserId();

  // États pour la réservation par livre
  reservingBookId: number | null = null;
  reservationSuccess: { bookId: number; message: string } | null = null;
  reservationError: { bookId: number; message: string } | null = null;

  // État du chargement
  loading = false;
  errorMessage = '';

  borrow: Borrow = new Borrow();

  constructor(
    private booksService: BooksService,
    private userAuthService: UserAuthService,
    private borrowService: BorrowService,
    private reservationService: ReservationService,
  ) { }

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

  borrowBook(bookId: number) {
    this.borrow.bookId = bookId;
    this.borrow.userId = this.userId;
    console.log(this.borrow);
    this.borrowService.borrowBook(this.borrow).subscribe(data => {
      console.log(data);
    },
    error => console.log(error));
  }

  reserveBook(bookId: number): void {
    if (this.reservingBookId !== null) return;

    this.reservationSuccess = null;
    this.reservationError = null;
    this.reservingBookId = bookId;

    this.reservationService.create(bookId, this.userId).subscribe({
      next: (response) => {
        this.reservingBookId = null;
        this.reservationSuccess = {
          bookId,
          message: 'Réservation créée avec succès ! Statut : ' + response.statut
        };
      },
      error: (err) => {
        this.reservingBookId = null;
        const serverMessage = err.error?.message || err.error;
        if (err.status === 409) {
          this.reservationError = {
            bookId,
            message: serverMessage || 'Conflit : cette réservation ne peut pas être créée.'
          };
        } else if (err.status === 404) {
          this.reservationError = {
            bookId,
            message: serverMessage || 'Livre ou adhérent introuvable.'
          };
        } else if (err.status === 0) {
          this.reservationError = {
            bookId,
            message: 'Le serveur est injoignable. Vérifiez que le backend est démarré.'
          };
        } else {
          this.reservationError = {
            bookId,
            message: 'Erreur ' + err.status + ' lors de la réservation. Veuillez réessayer.'
          };
        }
      }
    });
  }
}

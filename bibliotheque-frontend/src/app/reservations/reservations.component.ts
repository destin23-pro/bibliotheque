import { Component, OnInit } from '@angular/core';
import { Books } from '../_model/books';
import { Users } from '../_model/users';
import { Reservation } from '../_model/reservation';
import { BooksService } from '../_service/books.service';
import { UsersService } from '../_service/users.service';
import { ReservationService } from '../_service/reservation.service';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.css']
})
export class ReservationsContainerComponent implements OnInit {

  reservations: Reservation[] = [];
  books: Books[] = [];
  users: Users[] = [];

  // État du chargement des réservations (4 états requis)
  loading = false;
  errorMessage = '';

  // État du chargement des dropdowns
  loadingBooks = false;
  loadingUsers = false;

  selectedStatut = '';

  constructor(
    private reservationService: ReservationService,
    private booksService: BooksService,
    private usersService: UsersService
  ) { }

  ngOnInit(): void {
    this.loadReservations();
    this.loadBooks();
    this.loadUsers();
  }

  // ── Chargement des réservations ──────────────────────────────
  loadReservations(): void {
    this.loading = true;
    this.errorMessage = '';
    this.reservationService.getAll(this.selectedStatut || undefined).subscribe({
      next: (data) => {
        this.reservations = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.errorMessage = 'Le serveur est injoignable. Vérifiez que le backend est démarré puis réessayez.';
        } else {
          this.errorMessage = 'Erreur ' + err.status + ' lors du chargement des réservations. Veuillez réessayer.';
        }
      }
    });
  }

  // ── Chargement des livres (dropdown) ─────────────────────────
  loadBooks(): void {
    this.loadingBooks = true;
    this.booksService.getBooksList().subscribe({
      next: (data) => {
        this.books = data;
        this.loadingBooks = false;
      },
      error: (err) => {
        this.loadingBooks = false;
        console.error('Erreur chargement livres:', err);
      }
    });
  }

  // ── Chargement des adhérents (dropdown) ──────────────────────
  loadUsers(): void {
    this.loadingUsers = true;
    this.usersService.getUsersList().subscribe({
      next: (data) => {
        this.users = data;
        this.loadingUsers = false;
      },
      error: (err) => {
        this.loadingUsers = false;
        console.error('Erreur chargement adhérents:', err);
      }
    });
  }

  // ── Filtre par statut ────────────────────────────────────────
  onStatutFilter(statut: string): void {
    this.selectedStatut = statut;
    this.loadReservations();
  }

  // ── Callback après création ──────────────────────────────────
  onCreateSuccess(): void {
    this.loadReservations();
  }

  // ── Callback après annulation ────────────────────────────────
  onAnnulerSuccess(): void {
    this.loadReservations();
  }
}

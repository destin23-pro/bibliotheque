import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Books } from '../_model/books';
import { Users } from '../_model/users';
import { ReservationService } from '../_service/reservation.service';

@Component({
  selector: 'app-reservation-create',
  templateUrl: './reservation-create.component.html',
  styleUrls: ['./reservation-create.component.css']
})
export class ReservationCreateComponent implements OnInit {

  @Input() books: Books[] = [];
  @Input() users: Users[] = [];
  @Input() loadingBooks = false;
  @Input() loadingUsers = false;
  @Output() created = new EventEmitter<void>();

  selectedBookId: number | null = null;
  selectedUserId: number | null = null;

  submitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(private reservationService: ReservationService) { }

  ngOnInit(): void { }

  get isFormValid(): boolean {
    return this.selectedBookId !== null && this.selectedUserId !== null;
  }

  submit(): void {
    if (!this.isFormValid || this.submitting) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';
    this.submitting = true;

    this.reservationService.create(this.selectedBookId!, this.selectedUserId!).subscribe({
      next: (response) => {
        this.submitting = false;
        this.successMessage = 'Réservation créée avec succès. Statut : ' + response.statut;
        this.selectedBookId = null;
        this.selectedUserId = null;
        this.created.emit();
      },
      error: (err) => {
        this.submitting = false;
        this.successMessage = '';

        // Afficher le message EXACT du serveur pour chaque cas métier
        const serverMessage = err.error?.message || err.error;

        if (err.status === 409) {
          // RG-01, RG-02, RG-03, RG-05, RG-06 — message du serveur
          this.errorMessage = serverMessage || 'Conflit : cette réservation ne peut pas être créée.';
        } else if (err.status === 404) {
          // Livre ou adhérent introuvable
          this.errorMessage = serverMessage || 'Livre ou adhérent introuvable.';
        } else if (err.status === 400) {
          // Champ manquant — message de validation du serveur
          this.errorMessage = serverMessage || 'Champ manquant ou invalide.';
        } else if (err.status === 0) {
          this.errorMessage = 'Le serveur est injoignable. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Erreur ' + err.status + ' lors de la création. Veuillez réessayer.';
        }
      }
    });
  }
}

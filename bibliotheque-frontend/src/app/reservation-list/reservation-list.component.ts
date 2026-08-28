import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Reservation } from '../_model/reservation';
import { ReservationService } from '../_service/reservation.service';

@Component({
  selector: 'app-reservation-list',
  templateUrl: './reservation-list.component.html',
  styleUrls: ['./reservation-list.component.css']
})
export class ReservationListComponent implements OnInit {

  @Input() reservations: Reservation[] = [];
  @Output() annulerSuccess = new EventEmitter<void>();

  errorMessage = '';
  cancellingId: number | null = null;

  constructor(private reservationService: ReservationService) { }

  ngOnInit(): void { }

  canAnnuler(statut: string): boolean {
    return statut === 'EN_ATTENTE' || statut === 'DISPONIBLE';
  }

  annuler(id: number): void {
    if (!confirm('Voulez-vous vraiment annuler cette réservation ?')) {
      return;
    }
    this.errorMessage = '';
    this.cancellingId = id;

    this.reservationService.annuler(id).subscribe({
      next: () => {
        this.cancellingId = null;
        this.annulerSuccess.emit();
      },
      error: (err) => {
        this.cancellingId = null;
        const serverMessage = err.error?.message || err.error;

        if (err.status === 409) {
          // Message EXACT du serveur (RG-05, RG-06)
          this.errorMessage = serverMessage || 'Conflit : impossible d\'annuler cette réservation.';
        } else if (err.status === 404) {
          this.errorMessage = serverMessage || 'Réservation introuvable.';
        } else if (err.status === 0) {
          this.errorMessage = 'Le serveur est injoignable. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Erreur ' + err.status + ' lors de l\'annulation. Veuillez réessayer.';
        }
      }
    });
  }
}

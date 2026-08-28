import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Users } from '../_model/users';
import { UsersService } from '../_service/users.service';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent implements OnInit {

  users: Users[] = [];
  loading = false;
  errorMessage = '';

  constructor(private usersService: UsersService,
    private router: Router) { }

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {
    this.loading = true;
    this.errorMessage = '';
    this.usersService.getUsersList().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.errorMessage = 'Le serveur est injoignable. Vérifiez que le backend est démarré.';
        } else {
          this.errorMessage = 'Erreur ' + err.status + ' lors du chargement des utilisateurs.';
        }
      }
    });
  }

  userDetails(userId: number) {
    this.router.navigate(['user-details', userId]);
  }

  updateUser(userId: number) {
    this.router.navigate(['update-user', userId]);
  }

}

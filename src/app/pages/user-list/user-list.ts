import { Component } from '@angular/core';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  // Recherche par nom
  searchUser: string = '';

  // Liste des utilisateurs
  users: User[] = [
    { id: 1, name: 'Ahmed', email: 'ahmed@gmail.com', role: 'Admin' },
    { id: 2, name: 'Sarra', email: 'sarra@gmail.com', role: 'User' },
    { id: 3, name: 'Mohamed', email: 'mohamed@gmail.com', role: 'User' },
  ];

  get filteredUsers(): User[] {
    return this.users.filter((user) =>
      user.name.toLowerCase().includes(this.searchUser.trim().toLowerCase()),
    );
  }
}

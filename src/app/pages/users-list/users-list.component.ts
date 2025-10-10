import { Component } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { UsersService, User } from '../../services/users.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatToolbarModule, AsyncPipe],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
})
export class UsersListComponent {
  users$!: Observable<User[]>; // ⬅️ inicializamos luego
  loading = false;
  error: string | null = null;

  constructor(private usersService: UsersService) {
    this.users$ = this.usersService.users$; // ⬅️ aquí ya sí se puede usar
  }
}

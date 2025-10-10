import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService, User } from '../../services/users.service';
import { Router } from '@angular/router';

// Material
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-users-create',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './users-create.component.html',
  styleUrls: ['./users-create.component.scss']
})
export class UsersCreateComponent {
  newUser: User = {
    name: '',
    email: '',
    phone: '',
    website: '',
    company: { name: '' },
  };

  constructor(private usersService: UsersService, private router: Router) {}

  saveUser() {
    this.usersService.createUser(this.newUser).subscribe({
      next: () => this.router.navigate(['/users']),
      error: (err) => console.error('Error creando usuario', err),
    });
  }
}

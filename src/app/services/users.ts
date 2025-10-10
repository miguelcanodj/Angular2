import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { CreateUserDto } from '../models/create-user.dto';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  createUser(dto: CreateUserDto): Observable<User> {
    const newUser = {
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      company: { name: dto.companyName }
    };
    return this.http.post<User>(this.apiUrl, newUser);
  }
}

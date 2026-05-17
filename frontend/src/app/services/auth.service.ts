import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  registerUser(user: any) {
    return this.http.post("http://localhost:5000/api/auth/register", user);
  }
  loginUser(user: any) {
    return this.http.post("http://localhost:5000/api/auth/login", user);
  }
}

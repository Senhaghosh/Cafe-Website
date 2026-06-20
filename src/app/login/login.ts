import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  login() {

    if (
      this.email === 'admin@sipandchill.com' &&
      this.password === 'coffee123'
    ) {

      this.auth.login();

      this.router.navigate(['/']);

    } else {

      alert('Invalid Email or Password');

    }
  }
}
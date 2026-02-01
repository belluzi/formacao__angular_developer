import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor() {}

  doLogin() {
    localStorage.setItem('token', 'lcs112233');
  }

  doLogout() {
    localStorage.clear();
  }
}

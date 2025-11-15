import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { Player } from '../models/models';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(public http: HttpClient) { }

  async register(email: string, password: string, passwordConfirm: string): Promise<any> {

    let registerDTO = {
      email: email,
      password: password,
      passwordConfirm: passwordConfirm
    }

    let x = await lastValueFrom(this.http.post<any>(environment.apiUrl + "api/User/Register", registerDTO))
    console.log(x)
    return x;
  }

  // recupère les erreurs de l'api dans 
  async login(email: string, password: string): Promise<any> {

    try {
      let loginDTO = {
        email: email,
        password: password
      };   
      

      let x = await lastValueFrom(this.http.post<any>(environment.apiUrl + "api/User/Login", loginDTO));
      console.log(x);

      sessionStorage.setItem("token", x.token)
      sessionStorage.setItem("username", x.username)
      sessionStorage.setItem("playerId", x.playerId)
      sessionStorage.setItem("money", x.money)
      sessionStorage.setItem("elo", x.elo)

      return x;
    } catch (error: any) {
      throw error.error
    }
  }
}

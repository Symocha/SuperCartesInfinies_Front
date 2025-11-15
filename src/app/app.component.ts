import { Component } from '@angular/core';
import { MatchService } from './services/match.service';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { SearchingMatchDialogComponent } from './components/searchingMatchDialog/searchingMatchDialog.component';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatChipsModule,
    RouterOutlet,
    MatButtonModule,
    RouterModule
  ],
})
export class AppComponent {
  title = 'supercartesinfinies';

  constructor(public router: Router, public matchService: MatchService, private dialog:MatDialog,public authservice: AuthService) { }

  isLogged(): boolean {
    // TODO: Gérer l'affichage du joueur lorsqu'il est connecté
    return !!sessionStorage.getItem('token');
  }

  getUsername() {

    if (this.isLogged()) {
      return sessionStorage.getItem('username');
    } else {
      return "USERNAME";
    }

  }

  getMoney(){
    if(this.isLogged()){
      return sessionStorage.getItem('money')
    }
    return
  }

  getElo(){
    if(this.isLogged()){
      return sessionStorage.getItem('elo')
    }
    return
  }

  async logout() {
    // TODO: Gérer le logout
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('username');
    
    this.router.navigate(['login']);
  }
  
  async joinMatch() {
      // TODO: Anuglar: Afficher un dialogue qui montre que l'on attend de joindre un match
      let dialogRef = this.dialog.open(SearchingMatchDialogComponent, {
        height: '300px',
        width: '300px',
        disableClose: true
      });
      // TODO: Hub: Se connecter au Hub et joindre un match
    }

}

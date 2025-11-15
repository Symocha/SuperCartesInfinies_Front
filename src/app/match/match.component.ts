import { Component, OnInit } from '@angular/core';
import { MatchData, PlayerData } from '../models/models';
import { MatchService } from './../services/match.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HealthComponent } from './health/health.component';
import { MatButtonModule } from '@angular/material/button';
import { PlayerhandComponent } from './playerhand/playerhand.component';
import { EnemyhandComponent } from './enemyhand/enemyhand.component';
import { BattlefieldComponent } from './battlefield/battlefield.component';
import { HubService } from '../services/hub.service';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { ChatComponent } from '../components/chat/chat.component';


@Component({
  selector: 'app-match',
  templateUrl: './match.component.html',
  styleUrls: ['./match.component.css'],
  standalone: true,
  imports: [BattlefieldComponent, EnemyhandComponent, PlayerhandComponent, MatButtonModule, HealthComponent, CommonModule, ChatComponent]
})
export class MatchComponent implements OnInit {
  constructor(private route: ActivatedRoute, public router: Router, public matchService: MatchService, public apiService: ApiService, public hub: HubService) { }


  async ngOnInit() {
    // TODO Tâche Hub: Se connecter au Hub et obtenir le matchData
    //this.hub.joinMatch();
    // Test: À retirer une fois que le Hub est fonctionnel
    //let cards = await this.apiService.getPlayersCards();
    //this.matchService.playTestMatch(cards);

    // let fakeStartMatchEvent = this.faker.createFakeStartMatchEvent();
    //this.matchService.applyEvent(fakeStartMatchEvent);
    this.hub.getmsg(this.matchService.matchData?.match.id!)

  }

  endTurn() {
    // TODO Tâche Hub: Faire l'action sur le Hub et retirer fakeEndTurn
    //this.fakeEndTurn();
    this.hub.endTurn(this.matchService.match!.id);
  }

  surrender() {
    // TODO Tâche Hub: Faire l'action sur le Hub et retirer fakeSurrender
    //this.fakeSurrender();
    this.hub.surrender(this.matchService.match!.id);
  }

  endMatch() {
    this.matchService.clearMatch();
    this.router.navigate(['/'])
  }

  isVictory() {
    if (this.matchService.matchData?.winningPlayerId)
      return this.matchService.matchData!.winningPlayerId === this.matchService.playerData!.playerId
    return false;
  }

  isMatchCompleted() {
    return this.matchService.matchData?.match.isMatchCompleted;
  }
}

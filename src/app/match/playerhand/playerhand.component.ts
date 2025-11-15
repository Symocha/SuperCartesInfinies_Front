import { Component, Input, OnInit } from '@angular/core';
import { PlayableCard } from 'src/app/models/models';
import { CardComponent } from '../../components/card/card.component';
import { HubService } from 'src/app/services/hub.service';
import { MatchService } from 'src/app/services/match.service';
import { CommonModule } from '@angular/common';


@Component({
    selector: 'app-playerhand',
    templateUrl: './playerhand.component.html',
    styleUrls: ['./playerhand.component.css'],
    standalone: true,
    imports: [CardComponent, CommonModule]
})
export class PlayerhandComponent implements OnInit {

  @Input() cards: PlayableCard[] = [];
  isSpectator: Boolean = false;
  constructor(public hubService:HubService,public matchService:MatchService) { }
  playerA: number = 0;
  playerB: number = 0;
  spect: number = 0;
  ngOnInit() {
    
    
    this.playerA = this.matchService.matchData?.playerA.id!
    this.playerB = this.matchService.matchData?.playerB.id!
    this.spect = this.matchService.currentPlayerId!

    console.log(this.isSpectator)

    console.log(this.playerA)
    console.log(this.playerB)
    console.log(this.spect)
    
    if(this.playerA != this.spect && this.playerB != this.spect){
      this.isSpectator=true
    }
    console.log(this.isSpectator)
      
  }

  click(playableCardId:any){
    // TODO: Utiliser seulement une fois que l'on peut jouer des cartes (TP2)
    console.log("playcard: "+playableCardId)
    this.hubService.playCard(playableCardId,this.matchService.match?.id)
  }
}

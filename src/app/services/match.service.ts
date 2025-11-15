import { Card, MatchData, PlayableCard, Player } from 'src/app/models/models';
import { PlayerData } from '../models/models';
import { Injectable } from '@angular/core';
import { Match } from '../models/models';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import * as signalR from '@microsoft/signalr';
import { Router } from '@angular/router';
import { HubService } from './hub.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  match: Match | null = null;
  matchData: MatchData | null = null;
  currentPlayerId: number = -1;
  receivedMoney: number = 0;
  playerData: PlayerData | undefined;
  adversaryData: PlayerData | undefined;

  currentMatch: MatchData | undefined;
  opponentSurrendered: boolean = false;
  isCurrentPlayerTurn: boolean = false;

  isSpectator: boolean = false;
  Elo: number = 0;

  constructor(public router: Router, public authservice: AuthService) {
    //this.hub = hub;
  }

  clearMatch() {
    this.match = null;
    this.matchData = null;
    this.playerData = undefined;
    this.adversaryData = undefined;
    this.opponentSurrendered = false;
    this.isCurrentPlayerTurn = false;
  }

  playMatch(matchData: MatchData, currentPlayerId: number) {
    this.matchData = matchData;
    this.match = matchData.match;
    this.currentPlayerId = currentPlayerId;

    if (this.match.playerDataA.playerId == this.currentPlayerId) {
      this.playerData = this.match.playerDataA!;
      this.playerData.playerName = matchData.playerA.name;
      this.adversaryData = this.match.playerDataB!;
      this.adversaryData.playerName = matchData.playerB.name;
      this.isCurrentPlayerTurn = this.match.isPlayerATurn;
    }
    else {
      this.playerData = this.match.playerDataB!;
      this.playerData.playerName = matchData.playerB.name;
      this.adversaryData = this.match.playerDataA!;
      this.adversaryData.playerName = matchData.playerA.name;
      this.isCurrentPlayerTurn = !this.match.isPlayerATurn;
    }
    this.playerData.maxhealth = this.playerData.health;
    this.adversaryData.maxhealth = this.adversaryData.health;
  }

  // La méthode qui passe à travers l'arbre d'évènements reçu par le serveur
  // Utiliser pour mettre les données à jour et jouer les animations
  async applyEvent(event: any) {
    console.log("ApplyingEvent: " + event.eventType);
    switch (event.eventType) {
      case "StartMatch": {
        await new Promise(resolve => setTimeout(resolve, 1000));
        break;
      }

      case "GainMana": {
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          playerData.mana += event.mana;
        }
        break;
      }

      case "PlayerEndTurn": {
        if (this.match) {
          this.match.isPlayerATurn = !this.match.isPlayerATurn;
          this.isCurrentPlayerTurn = event.playerId != this.currentPlayerId;
        }

        break;
      }
      case "DrawCard": {
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          this.moveCard(playerData.cardsPile, playerData.hand, event.playableCardId);
          await new Promise(resolve => setTimeout(resolve, 250));
        }
        break;
      }
      case "CardDeath": {
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          this.moveCard(playerData.battleField, playerData.graveyard, event.playableCardId);
          await new Promise(resolve => setTimeout(resolve, 250));
        }
        break;
      }
      case "CardHeal": {
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          let card = playerData.battleField.find(c => c.id == event.playableCardId)
          if (card) {
            card.health += event.value
          }
        }

        break;
      }
      case "CardDamage": {
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          let card = playerData.battleField.find(c => c.id == event.cardId)
          if (card) {
            card.health -= event.value
          }
        }

        break;
      }
      case "PlayerDamage": {
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          playerData.health -= event.damage
        }
        break;
      }
      case "Attack": {

        break;
      }
      case "CardActivation":{
        let playerData = this.getPlayerData(event.playerId);
        if(playerData)
        {
          let card = playerData.battleField.find(c=>c.id == event.playableCardId)
          if(card){
            card.activationAnim++;
        }          
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
        break;
      }
      case "Power":{
        let playerData = this.getPlayerData(event.playerId);
        if(playerData)
        {
          let card = playerData.battleField.find(c=>c.id == event.playableCardId)
          if(card){
              card.powerAnim[event.powerType]++;
              await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }

        if(event.powerType==5){//Chaos power
          this.match?.playerDataA.battleField.forEach(c=>{
            let x = c.health
            c.health = c.attack
            c.attack=x
          });
          this.match?.playerDataB.battleField.forEach(c=>{
            let x = c.health
            c.health = c.attack
            c.attack=x
          });
        }
        break;
      }
      case "Status":{
        let playerData = this.getPlayerData(event.playerId);
        if(playerData)
        {
          let card = playerData.battleField.find(c=>c.id == event.playableCardId)
          if(card){
              card.statusAnim[event.statusType]++;
          await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
        break;
      }
      case "CardStatus":{
        let playerData = this.getPlayerData(event.playerId);
        if(playerData)
        {
          let card = playerData.battleField.find(c=>c.id == event.playableCardId)
          if(card){
            if(!card.statuses) card.statuses=[]
            let cs = card.statuses.find(s=>s.status.id=event.playableCardStatus.status.id)
            if(cs){
              cs.value=event.playableCardStatus.value
            }else{
              card.statuses.push(event.playableCardStatus)
            }
          }
        }
        break;

      }



      case "PlayCard": {
        console.log("playcardrecu: " + event.cardId)
        let playerData = this.getPlayerData(event.playerId);
        if (playerData) {
          playerData.mana -= event.cost;
          this.moveCard(playerData.hand, playerData.battleField, event.cardId);
          await new Promise(resolve => setTimeout(resolve, 250));
        }
        break;

      }
      case "EndMatch": {
        this.matchData!.winningPlayerId = event.winningPlayerId;
        this.match!.isMatchCompleted = true;
        let money = sessionStorage.getItem("money")
        let elo = sessionStorage.getItem('elo')
        //this.Elo = parseInt(elo!, 10);
        if (money !== null && typeof event.moneyReceivedByWinner === "number" && typeof event.moneyReceivedByLoser === "number") {
          let parsedMoney: number = parseInt(money, 10); // Explicitly typed      
          if (this.currentPlayerId == this.matchData!.winningPlayerId) {
            sessionStorage.setItem("money", parsedMoney + event.moneyReceivedByWinner)
            this.receivedMoney = event.moneyReceivedByWinner;
          }
          else {
            sessionStorage.setItem("money", parsedMoney + event.moneyReceivedByLoser)
            this.receivedMoney = event.moneyReceivedByLoser;
          }
        }

        if (elo !== null && typeof event.diffElo === "number") {
          let parsedElo: number = parseInt(elo, 10); // Explicitly typed      
          if (this.currentPlayerId == this.matchData!.winningPlayerId) {
            sessionStorage.setItem("elo", parsedElo + event.diffElo)
            this.Elo = event.diffElo;
            console.log(this.Elo)
          }
          else {
            sessionStorage.setItem("elo", (parsedElo - event.diffElo).toString())
            this.Elo = event.diffElo;
          }
        }

        break;
      }
    }
    if (event.events) {
      for (let e of event.events) {
        await this.applyEvent(e);
      }
    }
  }

  // Obtenir le PlayerData d'un match à partir de l'Id du Player
  getPlayerData(playerId: any): PlayerData | null {
    if (this.match) {
      if (playerId == this.match.playerDataA.playerId)
        return this.match.playerDataA;
      else if (playerId == this.match.playerDataB.playerId)
        return this.match.playerDataB;
    }
    return null;
  }

  // Déplace une carte d'un array à l'autre
  moveCard(src: PlayableCard[], dst: PlayableCard[], playableCardId: any) {
    let playableCard = src.find(c => c.id == playableCardId);

    if (playableCard != undefined) {
      let index = src.findIndex(c => c.id == playableCardId);
      // Retire l'élément de l'array
      src.splice(index, 1);
      dst.push(playableCard);
    }
  }

  spectateMatch(matchData: MatchData) {
    console.log("Spectating match:", matchData);
    this.currentMatch = matchData;
    this.isSpectator = true;
    // Optionally route to the match view
    this.router.navigate(['/match']);
  }




}

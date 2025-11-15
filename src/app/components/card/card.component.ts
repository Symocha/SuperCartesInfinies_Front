import { Component, Input, OnInit } from '@angular/core';
import { Card, PlayableCard, Rarete } from 'src/app/models/models';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { group, sequence, transition, trigger, useAnimation } from '@angular/animations';
import { shakeX, pulse, rubberBand, flip, shakeY, tada } from 'ng-animate';
import { MatGridListModule } from '@angular/material/grid-list';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css'],
  standalone: true,
  imports: [MatCardModule, FormsModule, CommonModule, MatGridListModule],
  animations: [
    trigger('powerAnimation', [
      transition(':increment', useAnimation(tada, {
        params: { timing: 1 }
      }))
    ]),
    trigger('battleCardAnimation', [
      transition(':increment', sequence([
        useAnimation(shakeY, {
        params: { timing: 2 }})
      ]))
    ])
  ]
})
export class CardComponent implements OnInit {

  @Input() card?: Card;
  @Input() pCard?: PlayableCard;
  @Input() show: string = "front";
  beautifulBackUrl = "https://i.pinimg.com/236x/3c/73/0d/3c730d6df70700a3c912a3c87d6d2027.jpg";

  powerStates:{[key: number]: number}={};
  statusStates:{[key: number]: number}={};
  serverUrl=environment.apiUrl;

  ngOnInit() {
    if (this.pCard){
      this.pCard.powerAnim=this.powerStates;
      this.pCard.statusAnim=this.statusStates;
      this.pCard.activationAnim=0;
    }
    if (this.card?.cardPowers) {
      for (let i = 0; i < this.card.cardPowers.length; i++) {
        this.powerStates[this.card?.cardPowers[i].power.id]=0;
      }
    }
    if (this.pCard?.statuses) {
      for (let i = 0; i < this.pCard.statuses.length; i++) {
        this.statusStates[this.pCard.statuses[i].status.id]=0;
      }
    }
  }
    // Retourne directement la valeur de l'énumération comme classe CSS
    getRarityClass(): string {
      return this.card?.rarity !== undefined ? Rarete[this.card.rarity] : ''; // Pas de transformation nécessaire
    }


  async animatePower() {
    if (this.card?.cardPowers) {
      for (let i = 0; i < this.card!.cardPowers.length; i++) {
        this.powerStates[this.card?.cardPowers[i].power.id]++;
        await new Promise(resolve => setTimeout(resolve, 1000)); // attendre 1 seconde entre les animations
      }
    }
    
    if (this.pCard?.statuses) {
      for (let i = 0; i < this.pCard?.statuses.length; i++) {
        this.statusStates[this.pCard?.statuses[i].status.id]++;
        await new Promise(resolve => setTimeout(resolve, 1000)); // attendre 1 seconde entre les animations
      }
    }
  }

  health():number{
    return this.pCard ? this.pCard.health : this.card!.health;
  }

  attack():number{
    return this.pCard ? this.pCard.attack : this.card!.attack;
  }
}

import { Component, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/services/api.service';
import { CardComponent } from '../card/card.component';
import {MatListModule} from '@angular/material/list';
import { Card } from 'src/app/models/models';
import { MatButton } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-addCardsDialog',
  standalone: true,
  imports: [CardComponent, MatListModule, MatButton, CommonModule, MatDialogModule],
  templateUrl: './addcardsdialog.component.html',
  styleUrl: './addcardsdialog.component.css'
})
export class AddCardsDialogComponent{
  constructor(public dialogRef:MatDialogRef<AddCardsDialogComponent>,public apiService:ApiService){}

  deckId:number=0
  cards:Card[]=[]
  selected:Card[]=[]
  addCard(card:Card){
    this.selected.push(card)
    this.cards.splice(this.cards.lastIndexOf(card),1)
  }
  removeCard(card:Card){
    this.cards.push(card)
    this.selected.splice(this.selected.lastIndexOf(card),1)
  }
  async addCards(){
    let ids:number[] = []
    this.selected.forEach(c=>{ids.push(c.id)})
    await this.apiService.addCards(this.deckId,ids)
    this.dialogRef.close();
  }
}

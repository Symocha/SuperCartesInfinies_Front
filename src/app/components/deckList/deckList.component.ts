import {Component, OnInit} from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { CommonModule } from '@angular/common';
import { Card, Deck } from 'src/app/models/models';
import {MatButtonModule} from '@angular/material/button';
import { CardComponent } from '../card/card.component';
import { MatDialog } from '@angular/material/dialog';
import { DeckNamingDialogComponent } from '../deckNamingDialog/deckNamingDialog.component';
import { AddCardsDialogComponent } from '../addcardsdialog/addcardsdialog.component';

@Component({
  selector: 'app-deckList',
  standalone: true,
  imports: [CommonModule,
    CardComponent,
    MatButtonModule,
  ],
  templateUrl: './deckList.component.html',
  styleUrl: './deckList.component.css'
})
export class DeckListComponent implements OnInit {
  constructor(public apiService: ApiService, private dialog:MatDialog) { }
  deckList:Deck[]=[]

  ngOnInit() {
    this.refreshList()
  }

  refreshList(){
    this.apiService.getPlayerDecks().then(decks => {
      this.deckList = decks.sort((a,b)=>{return +b.current-+a.current});
    });
  }

  async makeCurrent(id:number){
    await this.apiService.makeDeckCurrent(id)
    this.refreshList()
  }

  renameDeck(id:number){
    let dialogRef = this.dialog.open(DeckNamingDialogComponent, {
      disableClose: true
    });
    dialogRef.componentInstance.deckId=id
    dialogRef.afterClosed().subscribe(()=>this.refreshList())
  }

  createDeck(){
    let dialogRef = this.dialog.open(DeckNamingDialogComponent, {
            disableClose: true
          });
          dialogRef.afterClosed().subscribe(()=>this.refreshList())
  }

  async deleteDeck(id:number){
    let result = await this.apiService.deleteDeck(id)
    //if(result) this.deckList = this.deckList.filter(d=>d.id!=id)
    this.refreshList()
  }

  async removeCardFromDeck(deckId:number, cardId:number){
    await this.apiService.removeCardFromDeck(deckId,cardId)
    this.refreshList()
  }

  async addCards(id:number){
    let cards = await this.apiService.getCardsToEditDeck(id);
    let dialogRef = this.dialog.open(AddCardsDialogComponent, {
      maxHeight:"800px",
      disableClose: true
    });
    dialogRef.componentInstance.cards=cards;
    dialogRef.componentInstance.deckId=id;
    dialogRef.afterClosed().subscribe(()=>this.refreshList())
  }
}

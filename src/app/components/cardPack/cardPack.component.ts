import { Rarete } from './../../models/models';
import { CardPack } from 'src/app/models/models';
import { Component, Input, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { SearchingMatchDialogComponent } from '../searchingMatchDialog/searchingMatchDialog.component';
import { MatDialog } from '@angular/material/dialog';
import { CardsofPackDialogComponent } from '../CardsofPackDialog/CardsofPackDialog.component';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-cardPack',
  templateUrl: './cardPack.component.html',
  styleUrls: ['./cardPack.component.css'],
  standalone: true,
  imports: [MatCardModule]
})
export class CardPackComponent implements OnInit {


  @Input() cardPack?: CardPack;
  @Input() show: string = "front";
  @Input() Rarete: number = 0;
  beautifulBackUrl = "https://i.pinimg.com/236x/3c/73/0d/3c730d6df70700a3c912a3c87d6d2027.jpg";
  constructor(private dialog:MatDialog, public api: ApiService) { }

  ngOnInit() {
  }

  async buy() {
    // 
    let boughtCardsfromAPI = await this.api.buyCardPack(this.cardPack!.id)
    let dialogRef = this.dialog.open(CardsofPackDialogComponent, {
      data: { boughtcards: boughtCardsfromAPI }, // Passer les cartes achetées ici
      height: '500px',
      width: '1000px',
      disableClose: true
    });
}

     // Retourne directement la valeur de l'énumération comme classe CSS
     getRarityClass(): string {
      return this.cardPack?.defaultRarity !== undefined ? Rarete[this.cardPack.defaultRarity] : ''; // Pas de transformation nécessaire
    }
  
}

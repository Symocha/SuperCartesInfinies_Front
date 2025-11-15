import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { CardListComponent } from '../cardList/cardList.component';
import { CommonModule } from '@angular/common';
import { Card } from 'src/app/models/models';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CardListComponent, CommonModule],
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.css']
})
export class InventoryComponent implements OnInit {

  cardlist: Card[] = []
  constructor(public cardService: ApiService) { }

  async ngOnInit() {
    this.cardService.getPlayersCards().then(cards => {
      this.cardlist = cards;
      console.log(this.cardlist);
    });
  }

}

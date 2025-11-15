import { ApiService } from './../../services/api.service';
import { Component, OnInit } from '@angular/core';
import { CardListComponent } from '../cardList/cardList.component';
import { Card, CardPack } from 'src/app/models/models';
import { CommonModule } from '@angular/common';
import { CardPackComponent } from '../cardPack/cardPack.component';
import { CardPacklistComponent } from '../cardPacklist/cardPacklist.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CardPacklistComponent, CommonModule],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
  cardPacklist: CardPack[] = []

  constructor(public cardService: ApiService) { }


  async ngOnInit() {
    this.cardService.getAllCardPacks().then(cardPacks => {
      this.cardPacklist = cardPacks;
    });
  }



}

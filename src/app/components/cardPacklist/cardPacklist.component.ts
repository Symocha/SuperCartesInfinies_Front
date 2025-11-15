import { Component, Input, OnInit } from '@angular/core';
import { CardPack } from 'src/app/models/models';
import { CardPackComponent } from '../cardPack/cardPack.component';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-cardPacklist',
  templateUrl: './cardPacklist.component.html',
  styleUrls: ['./cardPacklist.component.css'],
  standalone: true,
  imports: [CardPackComponent, CommonModule, MatGridListModule]

})
export class CardPacklistComponent implements OnInit {

  @Input() list: CardPack[] = [];
  constructor() { }

  ngOnInit() {
  }

}

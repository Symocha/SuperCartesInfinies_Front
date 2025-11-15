import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { CardComponent } from '../card/card.component';
import { CommonModule } from '@angular/common';
import { Card, CardPack } from 'src/app/models/models';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-cardList',
  standalone: true,
  templateUrl: './cardList.component.html',
  imports: [CommonModule, CardComponent, MatGridListModule],
  styleUrls: ['./cardList.component.css']
})
export class CardListComponent implements OnInit {

  @Input() list: Card[] = [];

  sortedCardList: Card[] = []
  order: string = "dsc";
  sortBy: string = "attack";

  constructor() { }

  ngOnInit() {
    this.applySorting();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['list']) {
      this.applySorting();
    }
  }
  
  onSortChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.sortBy = selectElement.value;
    console.log(this.sortBy);    
    console.log(this.sortedCardList)
    this.applySorting();
  }

  onOrderChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const orderBy = selectElement.value;    
    this.order = orderBy;
    console.log(this.order);
    this.applySorting();
  }
  applySorting() {
    if(this.order === "asc") {
      this.sortedCardList = this.list.slice().sort((a, b) => {
        if (this.sortBy === 'attack') {
          return a.attack - b.attack;
        } else if (this.sortBy === 'health') {
          return a.health - b.health;
        } else if (this.sortBy === 'cost') {
          return a.cost - b.cost;
        }
        return 0;
      });
    }
    else{
      this.sortedCardList = this.list.slice().sort((a, b) => {
        if (this.sortBy === 'attack') {
          return b.attack - a.attack; 
        } else if (this.sortBy === 'health') {
          return b.health - a.health; 
        } else if (this.sortBy === 'cost') {
          return b.cost - a.cost;
        }
        return 0;
      });
    }
  }

}

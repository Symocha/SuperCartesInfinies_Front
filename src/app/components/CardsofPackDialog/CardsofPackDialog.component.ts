import { Component, Inject, OnInit } from '@angular/core';
import { SearchingMatchDialogComponent } from '../searchingMatchDialog/searchingMatchDialog.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { Card } from 'src/app/models/models';
import { ApiService } from 'src/app/services/api.service';
import { CardComponent } from '../card/card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-CardsofPackDialog',
  standalone: true,
  imports: [MatProgressSpinnerModule, MatButtonModule, MatDialogModule, CardComponent, CommonModule],
  templateUrl: './CardsofPackDialog.component.html',
  styleUrls: ['./CardsofPackDialog.component.css']
})
export class CardsofPackDialogComponent implements OnInit {
  
  cardlist: Card[] = []
  constructor(
    public dialogRef: MatDialogRef<SearchingMatchDialogComponent>,
    public cardService: ApiService,
    @Inject(MAT_DIALOG_DATA) public data: { boughtcards: Card[] } // Injection des données
  ) { }

  ngOnInit() {
    this.cardlist = this.data.boughtcards;
  }

  cancel(){
    this.dialogRef.close();
  }
}

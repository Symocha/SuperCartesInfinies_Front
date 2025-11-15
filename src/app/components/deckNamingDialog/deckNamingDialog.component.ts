import { Component, Input, input } from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from 'src/app/services/api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-deckNamingDialog',
  standalone: true,
  imports: [MatButtonModule, MatDialogModule, CommonModule, FormsModule, MatInputModule, MatFormFieldModule],
  templateUrl: './deckNamingDialog.component.html',
  styleUrl: './deckNamingDialog.component.css'
})
export class DeckNamingDialogComponent {
  constructor(public dialogRef:MatDialogRef<DeckNamingDialogComponent>,public apiService:ApiService){}
  name:string="";
  deckId:number=0;

  async createDeck(){
    if(this.name!=""){
      await this.apiService.createDeck(this.name)
      this.dialogRef.close()
    }
  }

  async renameDeck(){
    if(this.name!=""){
      await this.apiService.changeDeckName(this.deckId,this.name)
      this.dialogRef.close()
    }
  }
}

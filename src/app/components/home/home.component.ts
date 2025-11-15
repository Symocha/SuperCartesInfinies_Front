import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { MatButtonModule } from '@angular/material/button';
import { HubService } from 'src/app/services/hub.service';

import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import { SearchingMatchDialogComponent } from '../searchingMatchDialog/searchingMatchDialog.component';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    standalone: true,
    imports: [MatButtonModule, RouterOutlet, MatDialogModule]
})
export class HomeComponent implements OnInit {

  constructor(public router: Router, public match: MatchService,public hub:HubService, private dialog:MatDialog) { }

  ngOnInit() {

  }

  async joinMatch() {
    // TODO: Anuglar: Afficher un dialogue qui montre que l'on attend de joindre un match
    let dialogRef = this.dialog.open(SearchingMatchDialogComponent, {
      height: '300px',
      width: '300px',
      disableClose: true
    });
    // TODO: Hub: Se connecter au Hub et joindre un match
  }
}



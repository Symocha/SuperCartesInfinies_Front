import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Match } from 'src/app/models/models';
import { ApiService } from 'src/app/services/api.service';
import { CardComponent } from '../card/card.component';
import { MatButtonModule } from '@angular/material/button';
import { HubService } from 'src/app/services/hub.service';

@Component({
  selector: 'app-matchList',
  templateUrl: './matchList.component.html',
  styleUrls: ['./matchList.component.css'],
  standalone: true,
  imports: [CommonModule,
    MatButtonModule,
  ]
})
export class MatchListComponent implements OnInit {
  constructor(public api: ApiService, public hubService: HubService) { }

  matchList: Match[] = [];

  ngOnInit() {
    this.api.getMatches().then(matches => {
      this.matchList = matches;
      console.log(matches)
      console.log(matches[0])
    }).catch(error => {
      console.error('Error fetching matches:', error);
    });
  }

  async spectate(id: number) {
    console.log(`Spectating match with ID: ${id}`);
    try {
      await this.hubService.spectate(id);
    } catch (error) {
      console.error('Error spectating match:', error);
    }
  }
}

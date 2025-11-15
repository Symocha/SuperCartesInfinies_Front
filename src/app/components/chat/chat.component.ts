import { MatchService } from './../../services/match.service';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Comments } from 'src/app/models/models';
import { HubService } from 'src/app/services/hub.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule,
    MatButtonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})

export class ChatComponent {
  constructor(public matchService: MatchService, public hub: HubService) { }
  joined: boolean = false;
  newMessage = '';
  comments: Comments[] = []

  private refreshInterval: any;

  async ngOnInit() {
    this.comments = []
    this.refresh()

    this.refreshInterval = setInterval(() => {
      this.refresh();
    }, 2000);
  }

  async getMsg() {
    this.hub.sendMsg(this.matchService.matchData?.match.id!, "à rejoin le chat")
    this.joined = true;
  }
  async ngOnDestroy() {
    // Clear the interval when component is destroyed to prevent memory leaks
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  connectedPlayers = [
    { name: 'Math@gmail.com' },
    { name: 'Oli@gmail.com' }
  ];

  refresh() {
    this.comments = this.hub.messages
  }

  sendMessage() {
    console.log(this.matchService.matchData?.match.id + this.newMessage)
    this.hub.sendMsg(this.matchService.matchData?.match.id!, this.newMessage)
    this.refresh()
    setTimeout(() => {
      this.refresh();
    }, 1000);
  }

  mutePlayer(player: any) {
    console.log('Muted', player.name);
  }

  banPlayer(player: any) {
    console.log('Banned', player.name);
  }


}
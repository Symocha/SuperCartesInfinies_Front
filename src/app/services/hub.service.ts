import { Injectable, NgZone } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { Comments, MatchData } from '../models/models';
import { Router } from '@angular/router';
import { MatchService } from './match.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HubService {
  private hubConnection?: HubConnection;
  private isConnected = false;
  public messages: Comments[] = [];

  constructor(public router: Router, public match: MatchService, private zone: NgZone) { }

  public async getConnection(): Promise<HubConnection> {
    if (this.isConnected && this.hubConnection) {
      return this.hubConnection;
    }
    else {
      this.hubConnection = new HubConnectionBuilder().withUrl(environment.apiUrl+'/matchHub', { accessTokenFactory: () => sessionStorage.getItem("token")! }).build();

      //écoute des evenement du signalR
      this.hubConnection.on("JoinMatch", (matchData: MatchData) => {
    this.zone.run(() => {
        this.match.playMatch(matchData, +sessionStorage.getItem("playerId")!);
      });
      });

      this.hubConnection.on("OnError", (errorMessage: string) => {
    this.zone.run(() => {
        console.error("Error from server: ", errorMessage);
      });
      });

      this.hubConnection.on("ReceiveMessages", (msg: any[]) => {
    this.zone.run(() => {
        this.messages = []
        console.log(msg);
        msg.forEach(element => {
          var comment: Comments = {
            username: element.nom,
            message: element.texte
          };
          this.messages.push(comment);
        });
        console.log(this.messages)
        console.log(this.messages[2].username)
      });
      });

      this.hubConnection.on("MatchEvent", (event: any) => {
    this.zone.run(() => {
        console.log(event);
        this.match.applyEvent(event);
      });
      });

      await this.hubConnection.start().then(() => {
        this.isConnected = true;
        console.log('Connection started')
      }).catch((err) => console.error('Error while starting connection: ', err));

      this.hubConnection.onclose(() => {
        this.isConnected = false;
        console.log("Disconnected")
      });
      this.hubConnection.keepAliveIntervalInMilliseconds = 30000;
      return this.hubConnection;
    }
  }
  async joinMatch() {
    console.log("Joining match as " + sessionStorage.getItem("username") + " " + sessionStorage.getItem("playerId"));
    var connection = await this.getConnection();
    connection.invoke('JoinMatch').catch(err => console.error('Error joining match: ', err));
  }

  async surrender(matchId: number) {
    var connection = await this.getConnection();
    connection.invoke('Surrender', matchId).catch((err) => console.error('Error surrendering: ', err));
  }

  async endTurn(matchId: number) {
    var connection = await this.getConnection();
    connection.invoke("EndTurn", matchId);
    console.log("invoked")
  }

  async leaveQueue() {
    console.log("Leaving queue as " + sessionStorage.getItem("username") + " " + sessionStorage.getItem("playerId"));
    var connection = await this.getConnection();
    connection.invoke('LeaveQueue').catch(err => console.error('Error joining match: ', err));
  }
  async playCard(cardId: any, matchId: any) {
    var connection = await this.getConnection();
    connection.invoke('PlayCard', cardId, matchId).catch(err => console.error('Error joining match: ', err));

  }

  async getmsg(matchId: number) {
    console.log("envoyer")
    var connection = await this.getConnection();
    connection.invoke('getMsg', matchId).catch((err) => console.error('Error sending msg: ', err));
  }

  async spectate(matchId: number) {
    const connection = await this.getConnection();
    connection.invoke('SpectateMatch', matchId).catch(err => {
      console.error('Error spectating match:', err);
    });
    this.router.navigate(['/match/' + matchId]);
  }

  async sendMsg(matchId: number, message: String) {
    var connection = await this.getConnection();
    var username = sessionStorage.getItem('username');
    connection.invoke('sendMsg', matchId, username, message).catch((err) => console.error('Error sending msg: ', err));
  }

}

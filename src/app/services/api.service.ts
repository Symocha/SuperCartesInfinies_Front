import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Injectable } from '@angular/core';
import { catchError, lastValueFrom } from 'rxjs';
import { Card, CardPack, CardsStatsDTO, Deck, DeckStatsDTO, Match } from '../models/models';
@Injectable({
  providedIn: 'root'
})
export class ApiService {


  constructor(public http: HttpClient) { }

  async getAllCardPacks(): Promise<CardPack[]> {
    let result = await lastValueFrom(this.http.get<CardPack[]>(environment.apiUrl + 'api/card/GetCardPacks'));
    return result;
  }

  async getPlayersCards(): Promise<Card[]> {
    let result = await lastValueFrom(this.http.get<Card[]>(environment.apiUrl + 'api/card/GetPlayersCards'));
    return result;
  }
  async getCardPacks(): Promise<CardPack[]> {
    let result = await lastValueFrom(this.http.get<CardPack[]>(environment.apiUrl + 'api/card/GetCardPacks'));
    console.log(result);
    return result;
  }
  async buyCardPack(cardPackid: number): Promise<Card[]> {
    let result = await lastValueFrom(this.http.post<any>(environment.apiUrl + 'api/card/BuyCardPack/' + cardPackid, null).pipe(
      catchError((error) => {
        console.error('Error buying card pack:', error);
        throw error; // Gestion d'erreur si nécessaire
      })
    ));
    console.log(result);
    sessionStorage.setItem('money', result.money); // On met à jour l'argent du joueur dans le sessionStorage
    return result.boughtCards;// si le cardpack coûte plus cher que l'argent du joueur, on reçois une liste vide.
  }

  public async getPlayerDecks(): Promise<Deck[]> {
    let result = await lastValueFrom(this.http.get<Deck[]>(environment.apiUrl + 'api/decks/GetPlayerDecks'))
    return result;
  }

  public async createDeck(name: string): Promise<Deck> {
    var deckDTO = {
      Id: 0,
      Name: name
    }
    let result = await lastValueFrom(this.http.post<Deck>(environment.apiUrl + 'api/decks/CreateDeck', deckDTO))
    return result;
  }

  public async addCards(deckId: number, cardIds: number[]): Promise<any> {
    var deckDTO = {
      Id: deckId,
      CardIds: cardIds
    }
    let result = await lastValueFrom(this.http.post<any>(environment.apiUrl + 'api/decks/AddCards', deckDTO))
    return result;
  }

  public async removeCardFromDeck(deckId: number, cardId: number): Promise<any> {
    var deckDTO = {
      Id: deckId,
      CardIds: [cardId]
    }
    let result = await lastValueFrom(this.http.post<any>(environment.apiUrl + 'api/decks/RemoveCard', deckDTO))
    return result;
  }

  public async deleteDeck(deckId: number): Promise<any> {
    let result = await lastValueFrom(this.http.delete<any>(environment.apiUrl + 'api/decks/DeleteDeck/' + deckId))
    return result;
  }

  public async makeDeckCurrent(deckId: number): Promise<any> {
    var deckDTO = {
      Id: deckId
    }
    let result = await lastValueFrom(this.http.post<any>(environment.apiUrl + 'api/decks/MakeCurrent', deckDTO))
    return result;
  }

  public async changeDeckName(deckId: number, name: string): Promise<any> {
    var deckDTO = {
      Id: deckId,
      Name: name
    }
    let result = await lastValueFrom(this.http.post<any>(environment.apiUrl + 'api/decks/ChangeName', deckDTO))
    return result;
  }

  public async getCardsToEditDeck(deckId: number): Promise<Card[]> {
    let result = await lastValueFrom(this.http.get<Card[]>(environment.apiUrl + 'api/decks/GetCardsToEditDeck/' + deckId))
    return result;
  }

  public async getDeckStats():Promise<DeckStatsDTO[]>{
    let result = await lastValueFrom(this.http.get<DeckStatsDTO[]>(environment.apiUrl+ 'api/decks/GetDeckStats/'))
    return result;
  }

  public async getCardsStats():Promise<CardsStatsDTO>{
    let result = await lastValueFrom(this.http.get<CardsStatsDTO>(environment.apiUrl+ 'api/Card/GetCardsStats/'))
    return result;
  }

  public async getMatches(): Promise<Match[]> {
    let result = await lastValueFrom(this.http.get<Match[]>(environment.apiUrl + 'api/startingCards/GetMatches'))
    return result;
  }
}

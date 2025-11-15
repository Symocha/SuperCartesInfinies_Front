export enum Rarete { Commune, Rare, Epique, Legendaire }
export const rareteLabels = Object.keys(Rarete).filter(key => isNaN(Number(key)));
// rareteLabels = ["Commune", "Rare", "Epique", "Legendaire"]
export interface Player {
    id: number;
    name: string;
}

export interface Card {
    id: number;
    name: string;
    attack: number;
    health: number;
    cost: number;
    imageUrl: string;
    rarity: Rarete;
    cardPowers: CardPower[];
}
export interface CardPack {
    id: number;
    name: string;
    price: number;
    imageURL: string;
    defaultRarity: Rarete;
}

export interface MatchData {
    match: Match;
    playerA: Player;
    playerB: Player;
    winningPlayerId: number;
}
export interface Comments {
    username: String;
    message: String;
}
export interface Spectator {
    id: number;
    username: String;
    muted: Boolean;
}
export interface Match {
    id: number;
    isMatchCompleted: boolean;
    isPlayerATurn: boolean;
    playerDataA: PlayerData;
    playerDataB: PlayerData;
}

export interface PlayableCard {
    id: number;
    card: Card;
    health: number;
    attack: number;
    index:number;
    statuses:PlayableCardStatus[];
    activationAnim:number;
    powerAnim:{[key: number]: number};
    statusAnim:{[key: number]: number};
}

export interface PlayerData {
    id: number;
    health: number;
    maxhealth: number;
    mana: number;
    playerId: number;
    playerName: string;
    cardsPile: PlayableCard[];
    hand: PlayableCard[];
    battleField: PlayableCard[];
    graveyard: PlayableCard[];
    player: Player;
}

export interface CardPower {
    id: number;
    card: Card;
    power: Power;
    value: number;
}

export interface Power {
    id: number;
    name: string;
    description: string;
    iconURL: string;
}

export interface Deck {
    id: number;
    name: string;
    current: boolean;
    cards: Card[];
}

export interface Status{
    id: number;
    name: string;
    description: string;
    iconURL: string;
}

export interface PlayableCardStatus {
    id: number;
    playableCard: PlayableCard;
    status: Status;
    value: number;
}
export interface DeckStatsDTO {
    deckname: string;
    nbVictory: number;
    nbDefeat: number;
    costData: { [key:number]: number };
    rareteData: { [key : string]: number };
    attaqueAndDefenseData: { [key:number]: number[] };
}

export interface CardsStatsDTO {
    nbVictory: number;
    nbDefeat: number;
    costData: { [key:number]: number };
    rareteData: { [key: string]: number };
    attaqueAndDefenseData: { [key:number]: number[] };
}

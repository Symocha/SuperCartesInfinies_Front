
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MatchComponent } from './match/match.component';
import { RegisterComponent } from './components/register/register.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { ShopComponent } from './components/shop/shop.component';
import { CardComponent } from './components/card/card.component';
import { InventoryComponent } from './components/inventory/inventory.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { DeckListComponent } from './components/deckList/deckList.component';
import { StatsComponent } from './components/stats/stats.component';
import { MatchListComponent } from './components/matchList/matchList.component';

const routes: Routes = [
  { path: 'shop', component: ShopComponent },
  { path: 'inventory', component: InventoryComponent, canActivate: [authGuard] },
  { path: 'decks', component: DeckListComponent, canActivate: [authGuard] },
  { path: 'stats', component: StatsComponent, canActivate: [authGuard] },
  {path:'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},  
  {path: 'match/:id', component: MatchComponent, canActivate: [authGuard] },
  {
    path: '', component: HomeComponent, children: [
      { path: '', component: WelcomeComponent, canActivate: [authGuard] },

    ], canActivate: [authGuard]
  },
  { path: 'matchs', component: MatchListComponent },

  { path: '**', redirectTo: '/' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }

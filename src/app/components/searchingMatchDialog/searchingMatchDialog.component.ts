import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { HubService } from 'src/app/services/hub.service';
import { interval, Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-searchingMatchDialog',
  standalone: true,
  imports: [MatProgressSpinnerModule, MatButtonModule, MatDialogModule],
  templateUrl: './searchingMatchDialog.component.html',
  styleUrl: './searchingMatchDialog.component.css'
})
export class SearchingMatchDialogComponent {

  timerSubscription : Subscription|undefined;

  constructor(public dialogRef:MatDialogRef<SearchingMatchDialogComponent>, public hubService : HubService,public router: Router){}

  ngOnInit(){
    this.hubService.joinMatch();
    this.startTimer();
  }

  cancel(){
    this.timerSubscription?.unsubscribe();
    this.hubService.leaveQueue();
    this.dialogRef.close();
  }

  startTimer(): void {
    this.timerSubscription = interval(1000).subscribe(() => {
      if(this.hubService.match.match!=null){
        this.timerSubscription?.unsubscribe();
        this.router.navigate(['/match/' + this.hubService.match.matchData!.match.id]);
        this.dialogRef.close();
      }
    });
  }
}

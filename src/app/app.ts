import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HttpService } from './http';
import { SignalrService } from './signalr';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private roundId: number | undefined = 0;
  protected hasClickedCashout = false;

  constructor(
    protected svcSignalr: SignalrService,
    protected svcHttp: HttpService,
  ) {}

  ngOnInit() {
    this.svcSignalr.connect();
    this.svcSignalr.roundUpdate$.subscribe((data) => {
      this.roundId = data?.roundId;
    });
  }

  onPlaceBet() {
    this.svcHttp.placeBet(this.roundId!);
    this.hasClickedCashout = false;
  }

  onCashout() {
    this.svcHttp.cashOut(this.svcHttp.betReferenceId);
    this.hasClickedCashout = true;
  }
}

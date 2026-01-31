import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalrService } from './signalr';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('crash-game');

  constructor(private svcSignalr: SignalrService){}

  ngOnInit() {
    this.svcSignalr.connect();
  }
}

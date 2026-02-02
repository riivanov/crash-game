import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { IActiveRoundState, IGameBetStateTransactionData } from './api';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SignalrService {
  private hubConnection!: HubConnection;
  private connectionURL = 'https://rlgl-dev.bluecroco.com/hubs/1.0/transactions';
  private roundUpdateSubject = new BehaviorSubject<IActiveRoundState | null>(null)
  private creditResultSubject = new BehaviorSubject<IGameBetStateTransactionData | null>(null);
  public creditResult$ = this.creditResultSubject.asObservable();
  public roundUpdate$ = this.roundUpdateSubject.asObservable();

  public connect = async () => {
    await this.startConnections();
    this.addListeners();
  };

  private getConnection() {
    return new HubConnectionBuilder()
      .withUrl(this.connectionURL, {
        accessTokenFactory: () => {
          return `9c2123c5153242328ca14c83662521ded8b6c8f293184f1dad687da9ccd25bd8`;
        },
      })
      .build();
  }

  private async startConnections() {
    this.hubConnection = this.getConnection();
    await this.hubConnection.start();
    console.log(`connection started`);
    // .catch(err => console.error(`an error occurred while starting the connection ${err}`))
  }

  private addListeners() {
    this.hubConnection.on('roundUpdate', (data: IActiveRoundState) => {
      // console.log(data)
      this.roundUpdateSubject.next(data);
    });
    this.hubConnection.on('creditResult', (data: IGameBetStateTransactionData) => {
      console.log(data)
      this.creditResultSubject.next(data);
    })
  }
}

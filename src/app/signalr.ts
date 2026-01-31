import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

@Injectable({
  providedIn: 'root',
})
export class SignalrService {
  private hubConnection!: HubConnection;
  private connectionURL = 'https://rlgl-dev.bluecroco.com/hubs/1.0/transactions';

  public connect = async () => {
    await this.startConnections();
    this.addListeners();
  }

  private getConnection() {
    return new HubConnectionBuilder().withUrl(this.connectionURL, {
      accessTokenFactory: () => {
        return `9c2123c5153242328ca14c83662521ded8b6c8f293184f1dad687da9ccd25bd8`;
      }
    }).build();
  }

  private async startConnections() {
    this.hubConnection = this.getConnection();
    await this.hubConnection.start()
    console.log(`connection started`);
    // .catch(err => console.error(`an error occurred while starting the connection ${err}`))
  }

  private addListeners() {
    this.hubConnection.on("roundUpdate", (data)=> {
      console.log(data)
    })
  }
}

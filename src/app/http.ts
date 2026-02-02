import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IGameBetState } from './api';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private placeBetURL = `https://rlgl-dev.bluecroco.com/api/1.0/crash-games/request-place-bet`;
  private cashOutURL = `https://rlgl-dev.bluecroco.com/api/1.0/crash-games/request-cashout-bet`;
  private session = `9c2123c5153242328ca14c83662521ded8b6c8f293184f1dad687da9ccd25bd8`;
  public betReferenceId = '';

  constructor(private svcHttp: HttpClient) {}

  public placeBet(gameRoundId: number) {
    const body = {
      gameRoundId,
      amount: 1, // number; // (set 1.00)
      isFreeBet: false, // boolean; // (set to false)
      sequence: 0, // number; // (set to 0)
      betIndex: 0, //  number; // (set to 0)
      autoCashoutMultiplier: undefined, // number | undefined; // (set to undefined)
    };
    const headers = new HttpHeaders({
      'Content-Type': `application/json`,
      Authorization: `${this.session}`,
    });
    this.svcHttp.post(this.placeBetURL, body, { headers }).subscribe((val: any) => {
      console.log(val)
      if (val.success) {
        this.betReferenceId = val?.data?.betReferenceId;

      }
    } );
  }

  public cashOut(betReferenceId: string) {
    const body = {
      betReferenceId, //: string; // received in the response of the bet
      //placement request
      partialCashout: false, // boolean; // (set to false)
      sequence: 1, // number; // (set to 1)
    };
    const headers = new HttpHeaders({
      'Content-Type': `application/json`,
      Authorization: `${this.session}`,
    });
    this.svcHttp.post(this.cashOutURL, body, { headers }).subscribe((val) => console.log(val))
  }
}

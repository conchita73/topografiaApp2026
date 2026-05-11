import { Injectable } from '@angular/core';
import { Network } from '@capacitor/network';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  private networkStatus = new BehaviorSubject<boolean>(true);

  constructor() {
    this.initNetworkListener();
  }

  // 🔵 Para usar como Observable si quieres suscribirte
  isOnline(): Observable<boolean> {
    return this.networkStatus.asObservable();
  }

  // 🔵 Para hacer una comprobación rápida (true/false)
  isOnlineSync(): boolean {
    return this.networkStatus.value;
  }

  private async initNetworkListener() {
    const status = await Network.getStatus();
    this.networkStatus.next(status.connected);

    Network.addListener('networkStatusChange', (state) => {
      this.networkStatus.next(state.connected);
    });
  }
}



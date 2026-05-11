import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { NetworkService } from './network.service';
import { ObrasService } from './obras.service';

@Injectable({
  providedIn: 'root'
})
export class SyncService {

  constructor(
    private storageService: StorageService,
    private networkService: NetworkService,
    private obrasService: ObrasService
  ) {
    this.startSyncListener();
  }

  startSyncListener() {
    this.networkService.isOnline().subscribe(online => {
      if (online) {
        this.syncData();
      }
    });
  }

  async syncData() {
    const queue = await this.storageService.getQueue();

    for ( const item of queue) {
      try {
        if (item.type === 'pilote-update') {
          await this.obrasService.updatePilote(item.id, item.data).toPromise();
        }

        if (item.type === 'linealosa-update') {
          await this.obrasService.updateLineaLosa(item.id, item.data).toPromise();
        }
      } catch (e) {
        console.log('Error sincronizando item, se mantendrá en cola:', item);
        continue;
      }
    }

    await this.storageService.clearQueue();
    console.log('✔ Sincronización completada');
  }
}

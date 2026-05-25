import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { NetworkService } from './network.service';
import { ObrasService } from './obras.service';
import { ToastController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SyncService {
    private syncing = false;

  constructor(
    private storageService: StorageService,
    private networkService: NetworkService,
    private obrasService: ObrasService,
    private toastController: ToastController
  ) {
    this.startSyncListener();
  }

    startSyncListener() {
    this.networkService.isOnline().subscribe(online => {
      if (online) {
        console.log('Conexión recuperada. Iniciando sincronización...');
        this.syncData();
      }
    });
  }

  async syncData() {
     if (this.syncing) {
      return;
    }

    this.syncing = true;
    const queue = await this.storageService.getQueue();
    const failedItems: any[] = [];
     console.log('Cola pendiente antes de sincronizar:', queue);
       // 1. Si no hay nada pendiente, salimos
  if (queue.length === 0) {
    this.syncing = false;
    return;
  }

  // 2. Mensaje al empezar a sincronizar
  await this.mostrarToast('Sincronizando datos pendientes...', 'warning');


    for ( const item of queue) {
      try {
        if (item.type === 'pilote-update') {
            await firstValueFrom(
            this.obrasService.syncPilote(item.id, item.data)
          );
        }

        if (item.type === 'linealosa-update') {
          await firstValueFrom(
            this.obrasService.syncLineaLosa(item.id, item.data)
          );
        }

        console.log('Item sincronizado correctamente:', item);

      } catch (e) {
       /* console.log('Error sincronizando item, se mantendrá en cola:', item);
        continue;*/
          console.log('Error sincronizando item. Se mantiene en cola:', item, e);
        failedItems.push(item);
      }
    }

   /* await this.storageService.clearQueue();
    console.log('✔ Sincronización completada');
  }*/
  await this.storageService.setQueue(failedItems);

    console.log('Cola pendiente después de sincronizar:', failedItems);

    if (failedItems.length === 0) {
         await this.mostrarToast('Datos sincronizados correctamente', 'success');
      console.log(' Sincronización completada');
    } else {
      console.log(` Sincronización parcial. Quedan ${failedItems.length} elementos pendientes.`);
    }

    this.syncing = false;
  }
  private async mostrarToast(mensaje: string, color: string = 'primary') {
  const toast = await this.toastController.create({
    message: mensaje,
    duration: 2500,
    position: 'bottom',
    color
  });

  await toast.present();
}
}

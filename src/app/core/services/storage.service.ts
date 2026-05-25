
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private store: Storage | null = null;

  constructor(private storage: Storage) {
   // this.init();
  }

 /* async init() {
    this.store = await this.storage.create();
  }*/


 /* async addToQueue(item: any) {
    const queue = await this.store?.get('syncQueue') || [];
    queue.push(item);
    await this.store?.set('syncQueue', queue);
  }*/

     async addToQueue(item: any) {
    const store = await this.getStore();

    const queue = await store.get('syncQueue') || [];

    queue.push({
      ...item,
      localQueueId: Date.now(),
      createdAt: new Date().toISOString()
    });

    await store.set('syncQueue', queue);

    console.log('Elemento añadido a la cola:', item);
    console.log('Cola actual:', queue);
  }



  async getQueue() {
    const store = await this.getStore();

    return await store.get('syncQueue') || [];
  }


 async setQueue(queue: any[]) {
    const store = await this.getStore();

    await store.set('syncQueue', queue);
  }


  async clearQueue() {
    const store = await this.getStore();

    await store.set('syncQueue', []);
  }

   private async getStore(): Promise<Storage> {
    if (!this.store) {
      this.store = await this.storage.create();
    }

    return this.store;
  }
}


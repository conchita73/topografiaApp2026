
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private store: Storage | null = null;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    this.store = await this.storage.create();
  }

  async addToQueue(item: any) {
    const queue = await this.store?.get('syncQueue') || [];
    queue.push(item);
    await this.store?.set('syncQueue', queue);
  }

  async getQueue() {
    return await this.store?.get('syncQueue') || [];
  }
  async setQueue(queue: any[]) {
  await this.store?.set('syncQueue', queue);
}


  async clearQueue() {
    await this.store?.set('syncQueue', []);
  }
}


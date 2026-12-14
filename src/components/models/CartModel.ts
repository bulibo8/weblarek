import { IProduct } from '../../types';
import { IEvents } from '../base/Events';

export class CartModel {
  private items: IProduct[] = [];
  private events: IEvents;

  constructor(events: IEvents, items: IProduct[] = []) {
    this.events = events;
    this.items = items;
  }

  private emitChanged(): void {
    this.events.emit('cart:changed', {
      items: this.items,
      totalPrice: this.getTotalPrice(),
      totalCount: this.getTotalCount(),
    });
  }

  getItems(): IProduct[] {
    return this.items;
  }

  addItem(product: IProduct): void {
    if (!this.hasItem(product.id)) {
      this.items.push(product);
      this.emitChanged();
    }
  }

  removeItem(product: IProduct): void {
    const initialLength = this.items.length;
    this.items = this.items.filter((item) => item.id !== product.id);
    if (this.items.length !== initialLength) {
      this.emitChanged();
    }
  }

  clear(): void {
    if (this.items.length > 0) {
      this.items = [];
      this.emitChanged();
    }
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + (item.price ?? 0), 0);
  }

  getTotalCount(): number {
    return this.items.length;
  }

  hasItem(id: string): boolean {
    return this.items.some((item) => item.id === id);
  }
}
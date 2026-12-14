import { IProduct } from '../../types';
import { IEvents } from '../base/Events';

export class CatalogModel {
  private items: IProduct[] = [];
  private selectedProduct: IProduct | null = null;
  private events: IEvents;

  constructor(
    events: IEvents,
    items: IProduct[] = [],
    selectedProduct: IProduct | null = null
  ) {
    this.events = events;
    this.items = items;
    this.selectedProduct = selectedProduct;
  }

  setItems(items: IProduct[]): void {
    this.items = items;
    this.events.emit('catalog:changed', { items: this.items });
  }

  getItems(): IProduct[] {
    return this.items;
  }

  getProductById(id: string): IProduct | undefined {
    return this.items.find((item) => item.id === id);
  }

  setSelectedProduct(product: IProduct | null): void {
    this.selectedProduct = product;
    this.events.emit('product:selected', { product: this.selectedProduct });
  }

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }
}
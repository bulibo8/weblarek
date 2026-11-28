import { IProduct } from '../../types';

export class CatalogModel {
  private items: IProduct[];
  private selectedProduct: IProduct | null;

  constructor(items: IProduct[] = [], selectedProduct: IProduct | null = null) {
    this.items = items;
    this.selectedProduct = selectedProduct;
  }

  setItems(items: IProduct[]): void {
    this.items = items;
  }

  getItems(): IProduct[] {
    return this.items;
  }

  getProductById(id: string): IProduct | undefined {
    return this.items.find((item) => item.id === id);
  }

  setSelectedProduct(product: IProduct): void {
    this.selectedProduct = product;
  }

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }
}
import {
  IApi,
  IOrderRequest,
  IOrderResponse,
  IProductListResponse,
} from '../../types';

export class ShopApi {
  api: IApi;

  constructor(api: IApi) {
    this.api = api;
  }

  getProducts(): Promise<IProductListResponse> {
    return this.api.get<IProductListResponse>('/product/');
  }

  createOrder(order: IOrderRequest): Promise<IOrderResponse> {
    return this.api.post<IOrderResponse>('/order/', order);
  }
}
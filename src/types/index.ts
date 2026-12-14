export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export type TPayment = 'card' | 'cash' | '';

export interface IProduct {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number | null;
  description: string;
}

export interface IBuyer {
  payment: TPayment;
  address: string;
  email: string;
  phone: string;
}

export interface ICardImage {
  src: string;
  alt: string;
}

export interface ICardData {
  title: string;
  price: number | null;
}

export interface ICatalogCardData extends ICardData {
  category: string;
  image: ICardImage;
}

export interface ICardPreviewData extends ICatalogCardData {
  description: string;
  buttonText: string;
  buttonDisabled: boolean;
}

export interface IBasketCardData extends ICardData {
  index: number;
}

export type TErrors = Partial<Record<keyof IBuyer, string>>;

export interface IProductListResponse {
  total: number;
  items: IProduct[];
}

export interface IOrderRequest extends IBuyer {
  total: number;
  items: string[];
}

export interface IOrderResponse {
  id: string;
  total: number;
}
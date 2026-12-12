import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

export interface IBasketData {
  items: HTMLElement[];
  total: number;
  orderDisabled: boolean;
}

export interface IBasketActions {
  onOrderClick: () => void;
}

export class Basket extends Component<IBasketData> {
  private listElement: HTMLElement;
  private totalElement: HTMLElement;
  private orderButton: HTMLButtonElement;

  constructor(container: HTMLElement, actions: IBasketActions) {
    super(container);

    this.listElement = ensureElement<HTMLElement>('.basket__list', this.container);
    this.totalElement = ensureElement<HTMLElement>('.basket__price', this.container);
    this.orderButton = ensureElement<HTMLButtonElement>('.basket__button', this.container);

    this.orderButton.addEventListener('click', () => {
      actions.onOrderClick();
    });
  }

  set items(items: HTMLElement[]) {
    if (items.length === 0) {
      const emptyMessage = document.createElement('p');
      emptyMessage.textContent = 'Корзина пуста';
      this.listElement.replaceChildren(emptyMessage);
    } else {
      this.listElement.replaceChildren(...items);
    }
  }

  set total(value: number) {
    this.totalElement.textContent = `${value} синапсов`;
  }

  set orderDisabled(state: boolean) {
    this.orderButton.disabled = state;
  }
}
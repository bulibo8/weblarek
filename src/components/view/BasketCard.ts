import { Card } from './Card';
import { IBasketCardData } from '../../types';
import { ensureElement } from '../../utils/utils';

export interface IBasketCardActions {
  onDeleteClick?: () => void;
}

export class BasketCard extends Card<IBasketCardData> {
  private indexElement: HTMLElement;
  private deleteButton: HTMLButtonElement;

  constructor(container: HTMLElement, actions?: IBasketCardActions) {
    super(container);
    this.indexElement = ensureElement<HTMLElement>('.basket__item-index', this.container);
    this.deleteButton = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

    if (actions?.onDeleteClick) {
      this.deleteButton.addEventListener('click', actions.onDeleteClick);
    }
  }

  set index(value: number) {
    this.indexElement.textContent = String(value);
  }
}
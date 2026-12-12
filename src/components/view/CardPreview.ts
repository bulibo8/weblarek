import { Card, ICardBaseData } from './Card';
import { ensureElement } from '../../utils/utils';

export interface ICardPreviewData extends ICardBaseData {
  category: string;
  image: string;
  description: string;
  inBasket: boolean;
}

export interface ICardPreviewActions {
  onActionClick: () => void;
}

export class CardPreview extends Card<ICardPreviewData> {
  private actionButton: HTMLButtonElement;
  private isUnavailable = false;

  constructor(container: HTMLElement, actions: ICardPreviewActions) {
    super(container);

    this.actionButton = ensureElement<HTMLButtonElement>('.card__button', this.container);

    this.actionButton.addEventListener('click', () => {
      if (!this.isUnavailable) {
        actions.onActionClick();
      }
    });
  }

  override set price(value: number | null) {
    super.price = value;
    if (value === null) {
      this.isUnavailable = true;
      this.actionButton.disabled = true;
      this.actionButton.textContent = 'Недоступно';
    } else {
      this.isUnavailable = false;
      this.actionButton.disabled = false;
    }
  }

  set inBasket(value: boolean) {
    if (this.isUnavailable) {
      this.actionButton.disabled = true;
      this.actionButton.textContent = 'Недоступно';
      return;
    }
    this.actionButton.disabled = false;
    this.actionButton.textContent = value ? 'Удалить из корзины' : 'Купить';
  }
}
import { Card, ICardBaseData } from './Card';

export interface ICatalogCardData extends ICardBaseData {
  category: string;
  image: string;
}

export interface ICatalogCardActions {
  onClick: () => void;
}

export class CatalogCard extends Card<ICatalogCardData> {
  constructor(container: HTMLElement, actions: ICatalogCardActions) {
    super(container);

    this.container.addEventListener('click', () => {
      actions.onClick();
    });
  }
}
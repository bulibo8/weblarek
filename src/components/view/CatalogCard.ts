import { Card } from './Card';
import { ICatalogCardData, ICardImage } from '../../types';
import { categoryMap, CDN_URL } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';

export interface ICatalogCardActions {
  onClick?: () => void;
}

export class CatalogCard extends Card<ICatalogCardData> {
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;

  constructor(container: HTMLElement, actions?: ICatalogCardActions) {
    super(container);
    this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);

    if (actions?.onClick) {
      this.container.addEventListener('click', actions.onClick);
    }
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    Object.values(categoryMap).forEach((modifierClass) => {
      this.categoryElement.classList.remove(modifierClass);
    });
    const modifier = categoryMap[value as keyof typeof categoryMap];
    if (modifier) {
      this.categoryElement.classList.add(modifier);
    }
  }

  set image(data: ICardImage) {
  if (!data?.src) {
    return;
  }
  const src = data.src.startsWith('/') ? `${CDN_URL}${data.src}` : `${CDN_URL}/${data.src}`;
  this.setImage(this.imageElement, src, data.alt);
}
}
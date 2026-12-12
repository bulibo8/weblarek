import { Component } from '../base/Component';
import { categoryMap, CDN_URL } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';

export interface ICardBaseData {
  title: string;
  price: number | null;
  category?: string;
  image?: string;
  description?: string;
}

export class Card<T extends ICardBaseData> extends Component<T> {
  protected titleElement: HTMLElement;
  protected priceElement: HTMLElement;
  protected imageElement?: HTMLImageElement;
  protected categoryElement?: HTMLElement;
  protected descriptionElement?: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);

    this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
    this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);

    const image = this.container.querySelector<HTMLImageElement>('.card__image');
    if (image) {
      this.imageElement = image;
    }

    const category = this.container.querySelector<HTMLElement>('.card__category');
    if (category) {
      this.categoryElement = category;
    }

    const description = this.container.querySelector<HTMLElement>('.card__text');
    if (description) {
      this.descriptionElement = description;
    }
  }

  set title(value: string) {
    this.titleElement.textContent = value;
  }

  set price(value: number | null) {
    if (value === null) {
      this.priceElement.textContent = 'Бесплатно';
    } else {
      this.priceElement.textContent = `${value} синапсов`;
    }
  }

  set image(src: string) {
    if (this.imageElement) {
      const normalizedSrc = src.startsWith('/') ? `${CDN_URL}${src}` : `${CDN_URL}/${src}`;
      this.setImage(this.imageElement, normalizedSrc, this.titleElement.textContent || '');
    }
  }

  set category(value: string) {
    if (this.categoryElement) {
      this.categoryElement.textContent = value;
      Object.values(categoryMap).forEach((modifierClass) => {
        this.categoryElement?.classList.remove(modifierClass);
      });
      const modifier = categoryMap[value as keyof typeof categoryMap];
      if (modifier) {
        this.categoryElement.classList.add(modifier);
      }
    }
  }

  set description(value: string) {
    if (this.descriptionElement) {
      this.descriptionElement.textContent = value;
    }
  }
}
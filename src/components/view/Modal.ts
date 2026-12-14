import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

export interface IModalData {
  content: HTMLElement | null;
}

export class Modal extends Component<IModalData> {
  private closeButton: HTMLButtonElement;
  private contentElement: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);

    this.closeButton = ensureElement<HTMLButtonElement>('.modal__close', this.container);
    this.contentElement = ensureElement<HTMLElement>('.modal__content', this.container);

    this.closeButton.addEventListener('click', () => {
      this.close();
    });

    this.container.addEventListener('click', (event: MouseEvent) => {
      if (event.target === this.container) {
        this.close();
      }
    });
  }

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      this.close();
    }
  };

  set content(item: HTMLElement | null) {
    if (item) {
      this.contentElement.replaceChildren(item);
    } else {
      this.contentElement.replaceChildren();
    }
  }

  open(): void {
    this.container.classList.add('modal_active');
    document.addEventListener('keydown', this.handleKeyDown);
  }

  close(): void {
    this.container.classList.remove('modal_active');
    this.contentElement.replaceChildren();
    document.removeEventListener('keydown', this.handleKeyDown);
  }
}
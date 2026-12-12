import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

export interface IModalData {
  content: HTMLElement | null;
}

export interface IModalActions {
  onOpen?: () => void;
  onClose?: () => void;
}

export class Modal extends Component<IModalData> {
  private closeButton: HTMLButtonElement;
  private contentElement: HTMLElement;
  private actions?: IModalActions;

  constructor(container: HTMLElement, actions?: IModalActions) {
    super(container);
    this.actions = actions;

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

  set content(item: HTMLElement | null) {
    if (item) {
      this.contentElement.replaceChildren(item);
    } else {
      this.contentElement.replaceChildren();
    }
  }

  open(): void {
    this.container.classList.add('modal_active');
    this.actions?.onOpen?.();
  }

  close(): void {
    this.container.classList.remove('modal_active');
    this.contentElement.replaceChildren();
    this.actions?.onClose?.();
  }
}
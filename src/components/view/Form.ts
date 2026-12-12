import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

export interface IFormData {
  valid: boolean;
  errors: string;
}

export interface IFormActions {
  onSubmit: () => void;
}

export class Form<T extends IFormData> extends Component<T> {
  protected formElement: HTMLFormElement;
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;
  private formActions: IFormActions;

  constructor(container: HTMLElement, actions: IFormActions) {
    super(container);
    this.formActions = actions;

    this.formElement = this.container.matches('form')
      ? (this.container as HTMLFormElement)
      : ensureElement<HTMLFormElement>('form', this.container);

    this.submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', this.formElement);
    this.errorsElement = ensureElement<HTMLElement>('.form__errors', this.formElement);

    this.formElement.addEventListener('submit', (event: SubmitEvent) => {
      event.preventDefault();
      if (!this.submitButton.disabled) {
        this.formActions.onSubmit();
      }
    });
  }

  set valid(value: boolean) {
    this.submitButton.disabled = !value;
  }

  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
}
import { Form, IFormActions, IFormData } from './Form';
import { ensureElement } from '../../utils/utils';

export interface IContactsFormData extends IFormData {
  email: string;
  phone: string;
}

export interface IContactsFormActions extends IFormActions {
  onEmailChange?: (email: string) => void;
  onPhoneChange?: (phone: string) => void;
}

export class ContactsForm extends Form<IContactsFormData> {
  private emailInput: HTMLInputElement;
  private phoneInput: HTMLInputElement;

  constructor(container: HTMLElement, actions?: IContactsFormActions) {
    super(container, actions);

    this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', this.formElement);
    this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', this.formElement);

    this.emailInput.addEventListener('input', () => {
      actions?.onEmailChange?.(this.emailInput.value);
    });

    this.phoneInput.addEventListener('input', () => {
      actions?.onPhoneChange?.(this.phoneInput.value);
    });
  }

  set email(value: string) {
    if (this.emailInput.value !== value) {
      this.emailInput.value = value;
    }
  }

  set phone(value: string) {
    if (this.phoneInput.value !== value) {
      this.phoneInput.value = value;
    }
  }
}
import { Form, IFormActions, IFormData } from './Form';
import { TPayment } from '../../types';
import { ensureElement } from '../../utils/utils';

export interface IOrderFormData extends IFormData {
  payment: TPayment;
  address: string;
}

export interface IOrderFormActions extends IFormActions {
  onPaymentSelect?: (payment: Exclude<TPayment, ''>) => void;
  onAddressChange?: (address: string) => void;
}

export class OrderForm extends Form<IOrderFormData> {
  private cardButton: HTMLButtonElement;
  private cashButton: HTMLButtonElement;
  private addressInput: HTMLInputElement;

  constructor(container: HTMLElement, actions?: IOrderFormActions) {
    super(container, actions);

    this.cardButton = ensureElement<HTMLButtonElement>('button[name="card"]', this.formElement);
    this.cashButton = ensureElement<HTMLButtonElement>('button[name="cash"]', this.formElement);
    this.addressInput = ensureElement<HTMLInputElement>('input[name="address"]', this.formElement);

    this.cardButton.addEventListener('click', () => {
      actions?.onPaymentSelect?.('card');
    });

    this.cashButton.addEventListener('click', () => {
      actions?.onPaymentSelect?.('cash');
    });

    this.addressInput.addEventListener('input', () => {
      actions?.onAddressChange?.(this.addressInput.value);
    });
  }

  set payment(value: TPayment) {
    this.cardButton.classList.toggle('button_alt-active', value === 'card');
    this.cashButton.classList.toggle('button_alt-active', value === 'cash');
  }

  set address(value: string) {
    if (this.addressInput.value !== value) {
      this.addressInput.value = value;
    }
  }
}
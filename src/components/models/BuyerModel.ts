import { IBuyer, TErrors, TPayment } from '../../types';
import { IEvents } from '../base/Events';

export class BuyerModel {
  private payment: TPayment = '';
  private address = '';
  private email = '';
  private phone = '';
  private events: IEvents;

  constructor(events: IEvents, data: Partial<IBuyer> = {}) {
    this.events = events;
    this.setData(data);
  }

  private emitChanged(): void {
    this.events.emit('buyer:changed', {
      data: this.getData(),
      errors: this.validate(),
    });
  }

  setData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) {
      this.payment = data.payment;
    }
    if (data.address !== undefined) {
      this.address = data.address;
    }
    if (data.email !== undefined) {
      this.email = data.email;
    }
    if (data.phone !== undefined) {
      this.phone = data.phone;
    }
    this.emitChanged();
  }

  getData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      email: this.email,
      phone: this.phone,
    };
  }

  clear(): void {
    this.payment = '';
    this.address = '';
    this.email = '';
    this.phone = '';
    this.emitChanged();
  }

  validate(): TErrors {
    const errors: TErrors = {};

    if (!this.payment) {
      errors.payment = 'Не выбран вид оплаты';
    }
    if (!this.address.trim()) {
      errors.address = 'Укажите адрес доставки';
    }
    if (!this.email.trim()) {
      errors.email = 'Укажите емэйл';
    }
    if (!this.phone.trim()) {
      errors.phone = 'Укажите телефон';
    }

    return errors;
  }
}
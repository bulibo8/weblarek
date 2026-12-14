import './scss/styles.scss';
import { API_URL } from './utils/constants';
import { Api } from './components/base/Api';
import { EventEmitter } from './components/base/Events';
import { ShopApi } from './components/Api/ShopApi';
import { CatalogModel } from './components/models/CatalogModel';
import { CartModel } from './components/models/CartModel';
import { BuyerModel } from './components/models/BuyerModel';
import { Header } from './components/view/Header';
import { Gallery } from './components/view/Gallery';
import { Modal } from './components/view/Modal';
import { Success } from './components/view/Success';
import { Basket } from './components/view/Basket';
import { CatalogCard } from './components/view/CatalogCard';
import { CardPreview } from './components/view/CardPreview';
import { BasketCard } from './components/view/BasketCard';
import { OrderForm } from './components/view/OrderForm';
import { ContactsForm } from './components/view/ContactForm';
import { cloneTemplate, ensureElement } from './utils/utils';
import { IBuyer, IOrderRequest, IProduct, TPayment } from './types';

// Контейнеры и шаблоны
const pageWrapper = ensureElement<HTMLElement>('.page__wrapper');
const headerElement = ensureElement<HTMLElement>('.header');
const galleryElement = ensureElement<HTMLElement>('.gallery');
const modalElement = ensureElement<HTMLElement>('#modal-container');

const successTemplate = ensureElement<HTMLTemplateElement>('#success');
const cardCatalogTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const cardPreviewTemplate = ensureElement<HTMLTemplateElement>('#card-preview');
const cardBasketTemplate = ensureElement<HTMLTemplateElement>('#card-basket');
const basketTemplate = ensureElement<HTMLTemplateElement>('#basket');
const orderTemplate = ensureElement<HTMLTemplateElement>('#order');
const contactsTemplate = ensureElement<HTMLTemplateElement>('#contacts');

// Брокер событий и модели
const events = new EventEmitter();
const catalogModel = new CatalogModel(events);
const cartModel = new CartModel(events);
const buyerModel = new BuyerModel(events);

// Слой коммуникации
const baseApi = new Api(API_URL);
const shopApi = new ShopApi(baseApi);

// Компоненты представления
const header = new Header(headerElement, {
  onBasketClick: () => events.emit('basket:open'),
});

const gallery = new Gallery(galleryElement);

const modal = new Modal(modalElement, {
  onOpen: () => events.emit('modal:open'),
  onClose: () => events.emit('modal:close'),
});

const basket = new Basket(cloneTemplate(basketTemplate), {
  onOrderClick: () => events.emit('order:open'),
});

const orderForm = new OrderForm(cloneTemplate(orderTemplate), {
  onPaymentSelect: (payment: Exclude<TPayment, ''>) =>
    events.emit('order:payment', { payment }),
  onAddressChange: (address: string) =>
    events.emit('order:address', { address }),
  onSubmit: () => events.emit('order:submit'),
});

const contactsForm = new ContactsForm(cloneTemplate(contactsTemplate), {
  onEmailChange: (email: string) =>
    events.emit('contacts:email', { email }),
  onPhoneChange: (phone: string) =>
    events.emit('contacts:phone', { phone }),
  onSubmit: () => events.emit('contacts:submit'),
});

const successView = new Success(cloneTemplate(successTemplate), {
  onClose: () => modal.close(),
});

// Переиспользуемая карточка предпросмотра
const previewCard = new CardPreview(cloneTemplate(cardPreviewTemplate), {
  onActionClick: () => events.emit('card:action'),
});

// Вспомогательные функции отрисовки содержимого модального окна
function renderBasketContent(): void {
  const basketItems = cartModel.getItems().map((product, index) => {
    const card = new BasketCard(cloneTemplate(cardBasketTemplate), {
      onDeleteClick: () => events.emit('basket:remove', { product }),
    });

    return card.render({
      title: product.title,
      price: product.price,
      index: index + 1,
    });
  });

  modal.content = basket.render({
    items: basketItems,
    total: cartModel.getTotalPrice(),
    orderDisabled: cartModel.getTotalCount() === 0,
  });
}

function renderOrderFormContent(): void {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();
  const stepErrors = [errors.payment, errors.address].filter(Boolean).join('. ');

  modal.content = orderForm.render({
    payment: buyerData.payment,
    address: buyerData.address,
    valid: !errors.payment && !errors.address,
    errors: stepErrors,
  });
}

function renderContactsFormContent(): void {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();
  const stepErrors = [errors.email, errors.phone].filter(Boolean).join('. ');

  modal.content = contactsForm.render({
    email: buyerData.email,
    phone: buyerData.phone,
    valid: !errors.email && !errors.phone,
    errors: stepErrors,
  });
}

// --- Обработчики событий моделей данных ---

events.on('catalog:changed', () => {
  const cardElements = catalogModel.getItems().map((item) => {
    const card = new CatalogCard(cloneTemplate(cardCatalogTemplate), {
      onClick: () => events.emit('card:select', { product: item }),
    });

    return card.render({
      title: item.title,
      price: item.price,
      category: item.category,
      image: item.image,
    });
  });

  gallery.render({ catalog: cardElements });
});

events.on('product:selected', ({ product }: { product: IProduct | null }) => {
  if (!product) return;

  modal.content = previewCard.render({
    title: product.title,
    price: product.price,
    category: product.category,
    image: product.image,
    description: product.description,
    inBasket: cartModel.hasItem(product.id),
  });
  modal.open();
});

events.on('cart:changed', () => {
  header.render({ counter: cartModel.getTotalCount() });

  if (modalElement.classList.contains('modal_active') && modalElement.querySelector('.basket')) {
    renderBasketContent();
  }
});

events.on('buyer:changed', () => {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();

  if (modalElement.classList.contains('modal_active') && modalElement.querySelector('form[name="order"]')) {
    orderForm.render({
      payment: buyerData.payment,
      address: buyerData.address,
      valid: !errors.payment && !errors.address,
      errors: [errors.payment, errors.address].filter(Boolean).join('. '),
    });
  }

  if (modalElement.classList.contains('modal_active') && modalElement.querySelector('form[name="contacts"]')) {
    contactsForm.render({
      email: buyerData.email,
      phone: buyerData.phone,
      valid: !errors.email && !errors.phone,
      errors: [errors.email, errors.phone].filter(Boolean).join('. '),
    });
  }
});

// --- Обработчики событий представлений и действий пользователя ---

events.on('card:select', ({ product }: { product: IProduct }) => {
  catalogModel.setSelectedProduct(product);
});

events.on('card:action', () => {
  const selected = catalogModel.getSelectedProduct();
  if (!selected || selected.price === null) return;

  if (cartModel.hasItem(selected.id)) {
    cartModel.removeItem(selected);
  } else {
    cartModel.addItem(selected);
  }

  modal.close();
});

events.on('basket:open', () => {
  renderBasketContent();
  modal.open();
});

events.on('basket:remove', ({ product }: { product: IProduct }) => {
  cartModel.removeItem(product);
});

events.on('order:open', () => {
  renderOrderFormContent();
  modal.open();
});

events.on('order:payment', ({ payment }: { payment: Exclude<TPayment, ''> }) => {
  buyerModel.setData({ payment });
});

events.on('order:address', ({ address }: { address: string }) => {
  buyerModel.setData({ address });
});

events.on('order:submit', () => {
  const errors = buyerModel.validate();
  if (errors.payment || errors.address) return;

  renderContactsFormContent();
});

events.on('contacts:email', ({ email }: { email: string }) => {
  buyerModel.setData({ email });
});

events.on('contacts:phone', ({ phone }: { phone: string }) => {
  buyerModel.setData({ phone });
});

events.on('contacts:submit', () => {
  const buyerData: IBuyer = buyerModel.getData();
  const errors = buyerModel.validate();
  if (Object.keys(errors).length > 0) return;

  const orderPayload: IOrderRequest = {
    ...buyerData,
    total: cartModel.getTotalPrice(),
    items: cartModel.getItems().map((item) => item.id),
  };

  shopApi
    .createOrder(orderPayload)
    .then((response) => {
      cartModel.clear();
      buyerModel.clear();

      modal.content = successView.render({
        total: response.total,
      });
      modal.open();
    })
    .catch((error) => {
      contactsForm.render({ errors: 'Ошибка при оформлении заказа. Попробуйте ещё раз.' });
      console.error('Ошибка создания заказа:', error);
    });
});

events.on('modal:open', () => {
  pageWrapper.classList.add('page__wrapper_locked');
});

events.on('modal:close', () => {
  pageWrapper.classList.remove('page__wrapper_locked');
});

// Начальная инициализация счётчика и загрузка каталога
header.render({ counter: cartModel.getTotalCount() });

shopApi
  .getProducts()
  .then((response) => {
    catalogModel.setItems(response.items);
  })
  .catch((error) => {
    console.error('Ошибка при загрузке каталога:', error);
  });
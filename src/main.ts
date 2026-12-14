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
import { ContactsForm } from './components/view/ContactsForm';
import { cloneTemplate, ensureElement } from './utils/utils';
import { IBuyer, IOrderRequest, IProduct, TPayment } from './types';

// Контейнеры и шаблоны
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

const modal = new Modal(modalElement);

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
  onClose: () => events.emit('success:close'),
});

// Переиспользуемая карточка предпросмотра
const previewCard = new CardPreview(cloneTemplate(cardPreviewTemplate), {
  onActionClick: () => events.emit('card:action'),
});

function updateBasketView(): void {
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

  basket.render({
    items: basketItems,
    total: cartModel.getTotalPrice(),
    orderDisabled: cartModel.getTotalCount() === 0,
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
      image: { src: item.image, alt: item.title },
    });
  });

  gallery.render({ catalog: cardElements });
});

events.on('product:selected', () => {
  const product = catalogModel.getSelectedProduct();
  if (!product) return;

  const isUnavailable = product.price === null;
  const inBasket = cartModel.hasItem(product.id);
  const buttonText = isUnavailable
    ? 'Недоступно'
    : inBasket
      ? 'Удалить из корзины'
      : 'Купить';

  modal.render({
    content: previewCard.render({
      title: product.title,
      price: product.price,
      category: product.category,
      image: { src: product.image, alt: product.title },
      description: product.description,
      buttonText,
      buttonDisabled: isUnavailable,
    }),
  });
  modal.open();
});

events.on('cart:changed', () => {
  header.render({ counter: cartModel.getTotalCount() });
  updateBasketView();
});

events.on('buyer:changed', () => {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();

  orderForm.render({
    payment: buyerData.payment,
    address: buyerData.address,
    valid: !errors.payment && !errors.address,
    errors: [errors.payment, errors.address].filter(Boolean).join('. '),
  });

  contactsForm.render({
    email: buyerData.email,
    phone: buyerData.phone,
    valid: !errors.email && !errors.phone,
    errors: [errors.email, errors.phone].filter(Boolean).join('. '),
  });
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
  modal.render({
    content: basket.render(),
  });
  modal.open();
});

events.on('basket:remove', ({ product }: { product: IProduct }) => {
  cartModel.removeItem(product);
});

events.on('order:open', () => {
  modal.render({
    content: orderForm.render(),
  });
  modal.open();
});

events.on('order:payment', ({ payment }: { payment: Exclude<TPayment, ''> }) => {
  buyerModel.setData({ payment });
});

events.on('order:address', ({ address }: { address: string }) => {
  buyerModel.setData({ address });
});

events.on('order:submit', () => {
  modal.render({
    content: contactsForm.render(),
  });
});

events.on('contacts:email', ({ email }: { email: string }) => {
  buyerModel.setData({ email });
});

events.on('contacts:phone', ({ phone }: { phone: string }) => {
  buyerModel.setData({ phone });
});

events.on('contacts:submit', () => {
  const buyerData: IBuyer = buyerModel.getData();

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

      modal.render({
        content: successView.render({
          total: response.total,
        }),
      });
      modal.open();
    })
    .catch((error) => {
      contactsForm.render({ errors: 'Ошибка при оформлении заказа. Попробуйте ещё раз.' });
      console.error('Ошибка создания заказа:', error);
    });
});

events.on('success:close', () => {
  modal.close();
});

// Начальная синхронизация состояния и загрузка каталога
header.render({ counter: cartModel.getTotalCount() });
updateBasketView();
buyerModel.setData(buyerModel.getData());

shopApi
  .getProducts()
  .then((response) => {
    catalogModel.setItems(response.items);
  })
  .catch((error) => {
    console.error('Ошибка при загрузке каталога:', error);
  });
// import './scss/styles.scss';
// import {apiProducts} from './utils/data';
// import {CatalogModel} from './components/models/CatalogModel';
// import {CartModel} from './components/models/CartModel';
// import {BuyerModel} from './components/models/BuyerModel';
// import { API_URL } from './utils/constants';
// import { Api } from './components/base/Api';
// import { ShopApi } from './components/Api/ShopApi';

// // Проверка модели каталога товаров
// const catalogModel = new CatalogModel();
// catalogModel.setItems(apiProducts.items);

// console.log('--- Каталог товаров ---');
// console.log('Массив товаров из каталога', catalogModel.getItems());

// const firstProduct = apiProducts.items[0];
// if (firstProduct) {
//   console.log('Товар по id:', catalogModel.getProductById(firstProduct.id));
//   catalogModel.setSelectedProduct(firstProduct);
//   console.log('Выбранный товар для подробного отображения:', catalogModel.getSelectedProduct());
// }

// // Проверка модели корзины
// const cartModel = new CartModel();
// console.log('--- Корзина ---');
// console.log('Начальное состояние корзины:', cartModel.getItems());

// const secondProduct = apiProducts.items[1];
// if (firstProduct) {
//   cartModel.addItem(firstProduct);
// }
// if (secondProduct) {
//   cartModel.addItem(secondProduct);
// }
// console.log('Корзина после добавления товаров:', cartModel.getItems());
// console.log('Количество товаров в корзине:', cartModel.getTotalCount());
// console.log('Сумма стоимости товаров в корзине:', cartModel.getTotalPrice());

// if (firstProduct) {
//   console.log(`Есть ли товар ${firstProduct.id} в корзине`, cartModel.hasItem(firstProduct.id));
//   cartModel.removeItem(firstProduct);
//   console.log(`Корзина после удаления товара ${firstProduct.id}:`, cartModel.getItems());
//   console.log(`Есть ли товар ${firstProduct.id} в корзине после удаления:`, cartModel.hasItem(firstProduct.id));
// }

// console.log('Количество и сумма после удаления:', {
//   count: cartModel.getTotalCount(),
//   totalPrice: cartModel.getTotalPrice(),
// });

// cartModel.clear();
// console.log('Корзина после очистки:', cartModel.getItems());
// console.log('Количество товаров после очистки:', cartModel.getTotalCount());

// // Проверка модели покупателя
// const buyerModel = new BuyerModel();
// console.log('--- Покупатель ---');
// console.log('Начальные данные покупателя:', buyerModel.getData());
// console.log('Валидация пустых данных:', buyerModel.validate());

// buyerModel.setData({payment: 'card', email: 'test@example.com'});
// console.log('Данные после частичного сохранения (payment, email):', buyerModel.getData());
// console.log('Валидация после частичного сохранения:', buyerModel.validate());

// buyerModel.setData({ address: 'г. Екатеринбург, ул. Ленина, 10', phone: '+7912345678' });
// console.log('Данные после добавления address и phone (прежние поля сохранились):', buyerModel.getData());
// console.log('Валидация заполненных данных (ожидается пустой объект):', buyerModel.validate());

// buyerModel.clear();
// console.log('Данные покупателя после очистки:', buyerModel.getData());
// console.log('Валидация после очистки:', buyerModel.validate());

// const baseApi = new Api(API_URL);
// const shopApi = new ShopApi(baseApi);

// shopApi
//   .getProducts()
//   .then((response) => {
//     catalogModel.setItems(response.items);
//     console.log('--- Каталог товаров с сервера ---');
//     console.log('Ответ сервера (/product/):', response);
//     console.log('Сохранённый в модели каталог:', catalogModel.getItems());
//   })
//   .catch((error) => {
//     console.error('Ошибка при загрузке товаров с сервера:', error);
//   });

import './scss/styles.scss';
import { API_URL } from './utils/constants';
import { Api } from './components/base/Api';
import { ShopApi } from './components/Api/ShopApi';
import { CatalogModel } from './components/models/CatalogModel';
import { CartModel } from './components/models/CartModel';
import { Gallery } from './components/view/Gallery';
import { CatalogCard } from './components/view/CatalogCard';
import { CardPreview } from './components/view/CardPreview';
import { Modal } from './components/view/Modal';
import { cloneTemplate, ensureElement } from './utils/utils';
import { IProduct } from './types';

const galleryElement = ensureElement<HTMLElement>('.gallery');
const modalElement = ensureElement<HTMLElement>('#modal-container');
const cardCatalogTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const cardPreviewTemplate = ensureElement<HTMLTemplateElement>('#card-preview');

const catalogModel = new CatalogModel();
const cartModel = new CartModel();
const gallery = new Gallery(galleryElement);
const modal = new Modal(modalElement);

const previewCard = new CardPreview(cloneTemplate(cardPreviewTemplate), {
  onActionClick: () => {
    const selected = catalogModel.getSelectedProduct();
    if (!selected || selected.price === null) return;

    if (cartModel.hasItem(selected.id)) {
      cartModel.removeItem(selected);
    } else {
      cartModel.addItem(selected);
    }

    modal.close();
  },
});

function openProductPreview(product: IProduct) {
  catalogModel.setSelectedProduct(product);
  modal.content = previewCard.render({
    title: product.title,
    price: product.price,
    category: product.category,
    image: product.image,
    description: product.description,
    inBasket: cartModel.hasItem(product.id),
  });
  modal.open();
}

const baseApi = new Api(API_URL);
const shopApi = new ShopApi(baseApi);

shopApi
  .getProducts()
  .then((response) => {
    catalogModel.setItems(response.items);

    const cardElements = catalogModel.getItems().map((item) => {
      const card = new CatalogCard(cloneTemplate(cardCatalogTemplate), {
        onClick: () => openProductPreview(item),
      });

      return card.render({
        title: item.title,
        price: item.price,
        category: item.category,
        image: item.image,
      });
    });

    gallery.render({ catalog: cardElements });
  })
  .catch((error) => {
    console.error('Ошибка при загрузке каталога:', error);
  });
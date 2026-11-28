import './scss/styles.scss';
import {apiProducts} from './utils/data';
import {CatalogModel} from './components/models/CatalogModel';
import {CartModel} from './components/models/CartModel';
import {BuyerModel} from './components/models/BuyerModel';
import {Api} from './components/base/Api';
import {ShopApi} from './components/Api/ShopApi';

// Проверка модели каталога товаров
const catalogModel = new CatalogModel();
catalogModel.setItems(apiProducts.items);

console.log('--- Каталог товаров ---');
console.log('Массив товаров из каталога', catalogModel.getItems());

const firstProduct = apiProducts.items[0];
if (firstProduct) {
  console.log('Товар по id:', catalogModel.getProductById(firstProduct.id));
  catalogModel.setSelectedProduct(firstProduct);
  console.log('Выбранный товар для подробного отображения:', catalogModel.getSelectedProduct());
}

// Проверка модели корзины
const cartModel = new CartModel();
console.log('--- Корзина ---');
console.log('Начальное состояние корзины:', cartModel.getItems());

const secondProduct = apiProducts.items[1];
if (firstProduct) {
  cartModel.addItem(firstProduct);
}
if (secondProduct) {
  cartModel.addItem(secondProduct);
}
console.log('Корзина после добавления товаров:', cartModel.getItems());
console.log('Количество товаров в корзине:', cartModel.getTotalCount());
console.log('Сумма стоимости товаров в корзине:', cartModel.getTotalPrice());

if (firstProduct) {
  console.log(`Есть ли товар ${firstProduct.id} в корзине`, cartModel.hasItem(firstProduct.id));
  cartModel.removeItem(firstProduct);
  console.log(`Корзина после удаления товара ${firstProduct.id}:`, cartModel.getItems());
  console.log(`Есть ли товар ${firstProduct.id} в корзине после удаления:`, cartModel.hasItem(firstProduct.id));
}

console.log('Количество и сумма после удаления:', {
  count: cartModel.getTotalCount(),
  totalPrice: cartModel.getTotalPrice(),
});

cartModel.clear();
console.log('Корзина после очистки:', cartModel.getItems());
console.log('Количество товаров после очистки:', cartModel.getTotalCount());

// Проверка модели покупателя
const buyerModel = new BuyerModel();
console.log('--- Покупатель ---');
console.log('Начальные данные покупателя:', buyerModel.getData());
console.log('Валидация пустых данных:', buyerModel.validate());

buyerModel.setData({payment: 'card', email: 'test@example.com'});
console.log('Данные после частичного сохранения (payment, email):', buyerModel.getData());
console.log('Валидация после частичного сохранения:', buyerModel.validate());

buyerModel.setData({ address: 'г. Екатеринбург, ул. Ленина, 10', phone: '+7912345678' });
console.log('Данные после добавления address и phone (прежние поля сохранились):', buyerModel.getData());
console.log('Валидация заполненных данных (ожидается пустой объект):', buyerModel.validate());

buyerModel.clear();
console.log('Данные покупателя после очистки:', buyerModel.getData());
console.log('Валидация после очистки:', buyerModel.validate());

const apiBaseUrl = import.meta.env.VITE_API_ORIGIN || '';
const baseApi = new Api(apiBaseUrl);
const shopApi = new ShopApi(baseApi);

shopApi
  .getProducts()
  .then((response) => {
    catalogModel.setItems(response.items);
    console.log('--- Каталог товаров с сервера ---');
    console.log('Ответ сервера (/product/):', response);
    console.log('Сохранённый в модели каталог:', catalogModel.getItems());
  })
  .catch((error) => {
    console.error('Ошибка при загрузке товаров с сервера:', error);
  });
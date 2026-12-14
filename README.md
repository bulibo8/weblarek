# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

#### Данные
Интерфейс товара IProduct.
Описывает структуру карточки товара в каталоге и корзине. Используется для отображения списка товаров, открытия детальной карточки и расчёта стоимости заказа.

export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

`id: string` — уникальный идентификатор товара.
`title: string` - название товара.
`image: string` - путь или ссылка на изображение товара.
`category` - категория товара.
`price: number | null` - цена товара в валюте магазина; значение null означает, что товар недоступен для покупки.
`description: string` - подробное текстовое описание товара.

Интерфейс покупателя и тип способа оплаты.
Описывает данные, которые покупатель вводит при оформлении заказа (способ оплаты, контактные сведения и адрес доставки).

export type TPayment = 'card' | 'cash' | '';

export interface IBuyer {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
}

`payment: TPayment` - выбранный способ оплаты ('card' - оплата онлайн, 'cash' - оплата при получении наличными, '' - пустое значение).
`address: string` - адрес доставки покупателя.
`email: string` - адрес электронной почты покупателя.
`phone: string` - номер телефона покупателя.

Интерфейс клиента API `IApi`.
Описывает базовый контракт HTTP-клиента для выполнения запросов к серверу; используется слоем коммуникации (`ShopApi`) через композицию.

export interface IApi {
  baseUrl: string;
  get<T extends object>(uri: string): Promise<T>;
  post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

`baseUrl: string` — базовый URL сервера API.
`get<T extends object>(uri: string): Promise<T>` — выполняет `GET`-запрос по указанному пути и возвращает промис с ответом сервера.
`post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>` — отправляет объект данных в теле запроса (по умолчанию методом `'POST'`, либо переданным `ApiPostMethods`) и возвращает промис с ответом сервера.

Тип ошибок валидации `TErrors`.
Описывает частичный объект с сообщениями об ошибках по полям покупателя (`IBuyer`), формируемый методом `BuyerModel.validate()`.

export type TErrors = Partial<Record<keyof IBuyer, string>>;

Ключи соответствуют полям `IBuyer` (`payment`, `email`, `phone`, `address`), а значения (`string`) содержат текст ошибки для незаполненного или некорректного поля. При отсутствии ошибок возвращается пустой объект `{}`.

Интерфейс ответа списка товаров `IProductListResponse`.
Описывает структуру ответа сервера при получении каталога товаров через `ShopApi.getProducts()` (`GET /product/`).

export interface IProductListResponse {
  total: number;
  items: IProduct[];
}

`total: number` — общее количество доступных товаров.
`items: IProduct[]` — массив объектов товаров (`IProduct`).

Интерфейс запроса оформления заказа `IOrderRequest`.
Описывает полезную нагрузку, отправляемую на сервер при оформлении заказа через `ShopApi.createOrder()` (`POST /order/`): объединяет данные покупателя (`IBuyer`), итоговую сумму заказа и список идентификаторов выбранных товаров.

export interface IOrderRequest extends IBuyer {
  total: number;
  items: string[];
}

`payment: TPayment` — выбранный способ оплаты (`'card'`, `'cash'` или `''`).
`email: string` — электронная почта покупателя.
`phone: string` — телефон покупателя.
`address: string` — адрес доставки покупателя.
`total: number` — итоговая сумма заказа.
`items: string[]` — массив идентификаторов (`id`) товаров, входящих в заказ.

Интерфейс ответа при создании заказа `IOrderResponse`.
Описывает данные, возвращаемые сервером после успешной обработки заказа (`POST /order/`).

export interface IOrderResponse {
  id: string;
  total: number;
}

`id: string` — идентификатор оформленного заказа.
`total: number` — подтверждённая сумма оформленного заказа.

#### Модели данных
Модели данных отвечают за хранение состояния приложения и операции над ним, опираясь на интерфейсы IProduct и IBuyer. 
В приложении выделены три модели:   
Каталог на главной — хранит список всех товаров и выбранную карточку товара.
Корзина с товарами — хранит массив товаров, выбранных пользователем для покупки, и вычисляет показатели по ним.
Покупатель — хранит данные покупателя (`payment, address, email, phone`), обновляет их, очищает и выполняет проверку данных.

#### Класс «Каталог на главной» (CatalogModel).
Отвечает за хранение массива всех товаров и товара, выбранного для подробного отображения (выбранной карточки).

Конструктор:
`constructor(events: IEvents, items: IProduct[] = [], selectedProduct: IProduct | null = null)` — принимает брокер событий (`events: IEvents`), необязательный начальный массив товаров (`IProduct[]`) и необязательную выбранную карточку товара (`IProduct | null`).

Поля класса:
`events: IEvents` — брокер событий для уведомления подписчиков об изменении данных каталога и выбранного товара.
`items: IProduct[]` — массив товаров («Массив товаров»), хранящий все доступные в каталоге товары.
`selectedProduct: IProduct | null` — товар («Выбранная карточка»), выбранный для подробного отображения, либо null, если карточка не выбрана.

Методы класса:
`setItems(items: IProduct[]): void` — Сохранить массив товаров: сохраняет переданный массив товаров (items: IProduct[]) в модели. Возвращает void.
`getItems(): IProduct[]` — Список товаров: возвращает массив всех товаров из модели (IProduct[]).
`getProductById(id: string): IProduct | undefined` — получение одного товара по его идентификатору (id: string). Возвращает найденный объект IProduct или undefined.
`setSelectedProduct(product: IProduct | null): void` — Сохранить выбранную карточку: сохраняет товар для подробного отображения (product: IProduct | null). Возвращает void.
`getSelectedProduct(): IProduct | null` — Получить выбранную карточку: возвращает товар, выбранный для подробного отображения (IProduct | null).

#### Класс «Корзина с товарами» (CartModel).
Отвечает за хранение товаров, выбранных покупателем для покупки, а также за изменение состава корзины и расчёт значений по ней.

Конструктор:
`constructor(events: IEvents, items: IProduct[] = [])` — принимает брокер событий (`events: IEvents`) и необязательный начальный массив товаров в корзине (`IProduct[]`).

Поля класса:
`events: IEvents` — брокер событий для уведомления подписчиков об изменении состава корзины.
`items: IProduct[]` — массив товаров («Массив товаров»), добавленных покупателем в корзину.

Методы класса:
`getItems(): IProduct[]` — Список товаров: возвращает массив товаров, находящихся в корзине (`IProduct[]`).
`addItem(product: IProduct): void` — Добавлять товар: добавляет переданный товар (`product: IProduct`) в массив корзины и генерирует событие `cart:changed`. Возвращает `void`.
`removeItem(product: IProduct): void` — Удалять товар: удаляет переданный товар (`product: IProduct`) из массива корзины и генерирует событие `cart:changed`. Возвращает `void`.
`clear(): void` — очищает корзину (удаляет все товары из массива) и генерирует событие `cart:changed`. Возвращает `void`.
`getTotalPrice(): number` — Сумма стоимости товаров: возвращает суммарную стоимость всех товаров в корзине (`number`).
`getTotalCount(): number` — Количество товаров: возвращает количество товаров в корзине (`number`).
`hasItem(id: string): boolean` — Узнать наличие товара: принимает идентификатор товара (`id: string`) и возвращает `true`, если товар с таким `id` есть в корзине, иначе `false` (`boolean`).

#### Класс «Покупатель» (BuyerModel).
Отвечает за хранение данных покупателя при оформлении заказа, их сохранение (в том числе по отдельным полям без потери остальных), получение, очистку и проверку (валидацию).

Конструктор:
`constructor(events: IEvents, data: Partial<IBuyer> = {})` — принимает брокер событий (`events: IEvents`) и необязательный объект с начальными данными покупателя (`Partial<IBuyer>`) и заполняет соответствующие поля.

Поля класса:
`events: IEvents` — брокер событий для уведомления подписчиков об изменении данных покупателя.
`payment: TPayment` — выбранный способ оплаты (`'card' | 'cash' | ''`).
`address: string` — адрес покупателя.
`email: string` — электронная почта покупателя.
`phone: string` — телефон покупателя.

Методы класса:
`setData(data: Partial<IBuyer>): void` — Сохранение данных: принимает частичный или полный объект данных (`data: Partial<IBuyer>`) и обновляет переданные поля, сохраняя уже записанные значения остальных полей нетронутыми, после чего генерирует событие `buyer:changed`. Возвращает `void`.
`getData(): IBuyer` — Получение данных: возвращает объект со всеми текущими данными покупателя (`IBuyer`).
`clear(): void` — очищает все данные покупателя (сбрасывает поля `payment`, `address`, `email`, `phone` в пустые значения) и генерирует событие `buyer:changed`. Возвращает `void`.
`validate(): Partial<Record<keyof IBuyer, string>>` — Проверка данных: проверяет каждое поле на заполненность (поле валидно, если оно не пустое). Возвращает объект с текстами ошибок только для тех полей, которые не прошли проверку (например, `{ payment: 'Не выбран вид оплаты', email: 'Укажите емэйл' }`); если ошибок нет, возвращает пустой объект `{}`.

#### Слой коммуникации
Слой коммуникации отвечает за обмен данными между приложением и сервером «веб-ларёк». Вместо наследования от базового класса используется **композиция**: класс коммуникации принимает объект с интерфейсом `IApi` и вызывает его методы `get` и `post` для обращения к нужным эндпоинтам.

Класс коммуникации (`ShopApi`).
Инкапсулирует запросы к серверному API: получает список товаров с эндпоинта `/product/` и отправляет оформленный заказ на эндпоинт `/order/`.

Конструктор: 
`constructor(api: IApi)` - принимает объект, реализующий интерфейс `IApi` (`api: IApi`), и сохраняет его во внутреннем поле класса для выполнения сетевых запросов.

Поля класса:
`api: IApi` - экземпляр клиента API (`IApi`), используемый для выполнения `GET`- и `POST`-запросов.

Методы класса:
`getProducts(): Promise<IProductListResponse>` — выполняет `GET`-запрос на эндпоинт `/product/` и возвращает промис с объектом ответа сервера (`Promise<IProductListResponse>`), содержащим массив товаров (`items`) и их общее количество (`total`).
`createOrder(order: IOrderRequest): Promise<IOrderResponse>` — принимает данные заказа (`order: IOrderRequest`), отправляет их `POST` - запросом на эндпоинт `/order/` и возвращает промис с объектом подтверждения заказа (`Promise<IOrderResponse>`), содержащим идентификатор заказа и итоговую сумму.

#### Слой Представления (View)
Классы слоя Представления отвечают за отображение данных на странице и обработку действий пользователя. Каждый компонент отвечает за свой блок разметки или шаблон (`<template>`) из `index.html` и наследуется от базового класса `Component<T>`. Представления не содержат бизнес-логики и не обращаются к моделям напрямую: при действиях пользователя генерируется событие через брокер событий (`EventEmitter`), которое обрабатывает Презентер, а при изменении состояния моделей презентер обновляет соответствующие компоненты.

Любой компонент отображения может быть выведен в любой блок страницы, в том числе внутрь модального окна. Класс модального окна является самостоятельным контейнером и не имеет дочерних классов.

##### Шапка страницы (`Header`)
Наследуется от `Component<IHeaderData>`. Отображает шапку с кнопкой корзины (`.header__basket`) и счётчиком товаров (`.header__basket-counter`).

Конструктор:
`constructor(container: HTMLElement, actions?: IHeaderActions)` — принимает корневой DOM-элемент шапки (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: IHeaderActions`), например `{ onBasketClick: () => void }`.

Поля:
`protected basketButton: HTMLButtonElement` — кнопка открытия корзины (`.header__basket`).
`protected counterElement: HTMLElement` — элемент счётчика товаров в корзине (`.header__basket-counter`).

Сеттеры / методы:
`set counter(value: number): void` — обновляет отображаемое значение счётчика товаров в корзине.

События:
Клик по `.header__basket` вызывает переданный обработчик `onBasketClick` (генерирует событие открытия корзины).

##### Галерея каталога (`Gallery`)
Наследуется от `Component<IGalleryData>`. Отвечает за контейнер каталога товаров (`main.gallery`) на главной странице.

Конструктор:
`constructor(container: HTMLElement)` — принимает корневой DOM-элемент контейнера галереи (`container: HTMLElement`).

Поля:
`protected catalogElement: HTMLElement` — DOM-контейнер для размещения карточек товаров.

Сеттеры / методы:
`set catalog(items: HTMLElement[]): void` — заменяет содержимое контейнера каталога переданным списком элементов карточек.

События:
Карточки внутри галереи при клике генерируют событие выбора товара для просмотра, которое обрабатывается на уровне Презентера.

##### Модальное окно (`Modal`)
Наследуется от `Component<IModalData>`. Универсальный контейнер (`#modal-container`, `.modal`) для отображения любого содержимого (карточки товара, корзины, шагов оформления заказа, экрана успеха). Не имеет дочерних классов — содержимое передаётся как самостоятельный компонент в `.modal__content`.

Конструктор:
`constructor(container: HTMLElement, actions?: IModalActions)` — принимает корневой элемент модального окна (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: IModalActions`), например `{ onOpen?: () => void; onClose?: () => void }`.

Поля:
`protected closeButton: HTMLButtonElement` — кнопка закрытия модального окна (`.modal__close`).
`protected contentElement: HTMLElement` — контейнер содержимого модального окна (`.modal__content`).

Сеттеры / методы:
`set content(item: HTMLElement | null): void` — подставляет переданный DOM-элемент в `.modal__content` (или очищает его при передаче `null`).
`open(): void` — открывает модальное окно, навешивает обработчики закрытия и вызывает коллбэк `onOpen`.
`close(): void` — закрывает модальное окно, очищает содержимое, снимает обработчики и вызывает коллбэк `onClose`.

События:
Закрывается по клику на `.modal__close`, по клику на оверлей вне `.modal__container` и по нажатию `Escape`, вызывая обработчик закрытия (`onClose`).

##### Окно подтверждения заказа (`Success`)
Наследуется от `Component<ISuccessData>`. Отображает блок `#success` (`.order-success`) с суммой списания (`.order-success__description`) и кнопкой возврата (`.order-success__close`).

Конструктор:
`constructor(container: HTMLElement, actions?: ISuccessActions)` — принимает корневой DOM-элемент блока успешного заказа (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: ISuccessActions`), например `{ onClose: () => void }`.

Поля:
`protected totalElement: HTMLElement` — элемент вывода списанной суммы (`.order-success__description`).
`protected closeButton: HTMLButtonElement` — кнопка закрытия окна подтверждения (`.order-success__close`).

Сеттеры / методы:
`set total(value: number): void` — выводит сумму оформленного заказа в `.order-success__description`.

События:
Клик по `.order-success__close` вызывает обработчик `onClose` (закрытие окна подтверждения).

##### Корзина (`Basket`)
Наследуется от `Component<IBasketData>`. Отображает шаблон `#basket` (`.basket`): список товаров (`.basket__list`), общую стоимость (`.basket__price`) и кнопку оформления (`.basket__button`).

Конструктор:
`constructor(container: HTMLElement, actions?: IBasketActions)` — принимает корневой DOM-элемент корзины (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: IBasketActions`), например `{ onOrderClick: () => void }`.

Поля:
`protected listElement: HTMLElement` — контейнер списка товаров в корзине (`.basket__list`).
`protected totalElement: HTMLElement` — элемент отображения общей стоимости заказа (`.basket__price`).
`protected orderButton: HTMLButtonElement` — кнопка перехода к оформлению заказа (`.basket__button`).

Сеттеры / методы:
`set items(items: HTMLElement[]): void` — выводит переданный список элементов карточек в `.basket__list` либо отображает состояние пустой корзины, если массив пуст.
`set total(value: number): void` — обновляет общую стоимость товаров в `.basket__price`.
`set orderDisabled(state: boolean): void` — блокирует или разблокирует кнопку `.basket__button` (`disabled = state`).

События:
Клик по `.basket__button` вызывает обработчик `onOrderClick` (переход к оформлению заказа).

##### Карточки товара (`Card` и дочерние классы)
Три класса карточек для шаблонов `#card-catalog`, `#card-preview` и `#card-basket` имеют общего родителя `Card<T>` (наследуется от `Component<T>`), куда вынесены общие элементы и сеттеры (`title`, `price`).

`Card<T>` (базовый класс):
Конструктор:
`constructor(container: HTMLElement)` — принимает корневой DOM-элемент карточки (`container: HTMLElement`).

Поля:
`protected titleElement: HTMLElement` — элемент заголовка карточки (`.card__title`).
`protected priceElement: HTMLElement` — элемент цены карточки (`.card__price`).

Сеттеры / методы:
`set title(value: string): void` — устанавливает название товара.
`set price(value: number | null): void` — форматирует и выводит цену товара либо текст недоступности, если `price === null`.

`CatalogCard` (шаблон `#card-catalog`):
Назначение: отображает товар в каталоге (`.card__category` с модификатором из `categoryMap`, `.card__title`, `.card__image`, `.card__price`).

Конструктор:
`constructor(container: HTMLElement, actions?: ICardActions)` — принимает корневой DOM-элемент карточки каталога (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: ICardActions`), например `{ onClick: () => void }`.

Поля:
Наследует поля `Card<ICatalogCardData>` (использует `titleElement`, `priceElement`, `imageElement`, `categoryElement`).

Сеттеры / методы:
Наследует сеттеры `title`, `price`.

События:
Клик по карточке вызывает обработчик `onClick` (выбор товара для просмотра в модальном окне).

`CardPreview` (шаблон `#card-preview`):
Назначение: отображает детальную карточку товара (включая `.card__text`) и кнопку `.card__button` («Купить», «Удалить из корзины» или заблокированную «Недоступно», если `price === null`).

Конструктор:
`constructor(container: HTMLElement, actions?: ICardPreviewActions)` — принимает корневой DOM-элемент детальной карточки (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: ICardPreviewActions`), например `{ onActionClick: () => void }`.

Поля:
Наследует поля `Card<ICardPreviewData>` (использует `titleElement`, `priceElement`, `imageElement`, `categoryElement`, `descriptionElement`, `actionButton`).

Сеттеры / методы:
Наследует сеттеры `title`, `price`, `image`, `category`, `description` от `Card`.
`set inBasket(value: boolean): void` — обновляет текст и состояние кнопки `.card__button` в зависимости от наличия товара в корзине и доступности цены (`price === null`).

События:
Клик по активной `.card__button` вызывает обработчик `onActionClick` (добавление или удаление товара из корзины).

`BasketCard` (шаблон `#card-basket`):
Назначение: отображает элемент товара в корзине (`.basket__item-index`, `.card__title`, `.card__price`) и кнопку удаления `.basket__item-delete`.

Конструктор:
`constructor(container: HTMLElement, actions?: IBasketCardActions)` — принимает корневой DOM-элемент карточки в корзине (`container: HTMLElement`) и необязательный объект обработчиков (`actions?: IBasketCardActions`), например `{ onDeleteClick: () => void }`.

Поля:
`protected indexElement: HTMLElement` — элемент порядкового номера товара в корзине (`.basket__item-index`).
`protected deleteButton: HTMLButtonElement` — кнопка удаления товара из корзины (`.basket__item-delete`).
Наследует `titleElement` и `priceElement` от `Card`.

Сеттеры / методы:
Наследует сеттеры `title` и `price` от `Card`.
`set index(value: number): void` — выводит порядковый номер позиции в корзине (`value`).

События:
Клик по `.basket__item-delete` вызывает обработчик `onDeleteClick` (удаление товара из корзины).

##### Формы оформления заказа (`Form` и дочерние классы)
Два класса форм для шаблонов `#order` и `#contacts` имеют общего родителя `Form<T>` (наследуется от `Component<T>`), куда вынесена общая работа с формой, вывод ошибок (`.form__errors`) и управление кнопкой отправки (`button[type="submit"]`).

`Form<T>` (базовый класс):
Конструктор:
`constructor(container: HTMLFormElement, actions?: IFormActions)` — принимает DOM-элемент формы (`container: HTMLFormElement`) и необязательный объект обработчиков (`actions?: IFormActions`), например `{ onSubmit?: () => void }`.

Поля:
`protected formElement: HTMLFormElement` — ссылка на элемент формы (`container`).
`protected submitButton: HTMLButtonElement` — кнопка отправки формы (`button[type="submit"]`).
`protected errorsElement: HTMLElement` — элемент вывода сообщений об ошибках валидации (`.form__errors`).
`protected formActions?: IFormActions` — сохранённый объект обработчиков формы.

Сеттеры / методы:
`set valid(value: boolean): void` — включает или отключает кнопку отправки (`submitButton.disabled = !value`).
`set errors(value: string): void` — отображает текст ошибки в `.form__errors`.

События:
Отправка формы (`submit`) отменяет стандартное поведение браузера (`preventDefault()`) и вызывает обработчик отправки (`onSubmit`), а изменения полей ввода делегируются в дочерних классах форм.

`OrderForm` (шаблон `#order` — первый шаг):
Назначение: отвечает за выбор способа оплаты (`button[name="card"]`, `button[name="cash"]`), ввод адреса (`input[name="address"]`), вывод ошибок и активность кнопки «Далее» (`.order__button`) только при отсутствии ошибок, выбранном способе оплаты и непустом адресе.

Конструктор:
`constructor(container: HTMLFormElement, actions?: IOrderFormActions)` — принимает DOM-элемент формы первого шага (`container: HTMLFormElement`) и необязательный объект обработчиков (`actions?: IOrderFormActions`), например `{ onPaymentSelect?: (payment: Exclude<TPayment, ''>) => void; onAddressChange?: (address: string) => void; onSubmit?: () => void }`.

Поля:
`protected cardButton: HTMLButtonElement` — кнопка выбора оплаты картой (`button[name="card"]`).
`protected cashButton: HTMLButtonElement` — кнопка выбора оплаты наличными (`button[name="cash"]`).
`protected addressInput: HTMLInputElement` — поле ввода адреса доставки (`input[name="address"]`).
Наследует `formElement`, `submitButton`, `errorsElement` и `formActions` от `Form`.

Сеттеры / методы:
Наследует `valid` и `errors` от `Form`.
`set payment(value: TPayment): void` — подсвечивает активную кнопку способа оплаты (`'card'` или `'cash'`).
`set address(value: string): void` — обновляет значение поля ввода адреса (`HTMLInputElement.value`).

События:
Клик по `button[name="card"]` / `button[name="cash"]`, ввод в `input[name="address"]` и отправка формы (`submit`) вызывают соответствующие обработчики для передачи данных в Презентер.

`ContactsForm` (шаблон `#contacts` — второй шаг):
Назначение: отвечает за ввод email (`input[name="email"]`) и телефона (`input[name="phone"]`), вывод ошибок и активность кнопки «Оплатить» только при отсутствии ошибок и заполненных полях почты и телефона.

Конструктор:
`constructor(container: HTMLFormElement, actions?: IContactsFormActions)` — принимает DOM-элемент формы второго шага (`container: HTMLFormElement`) и необязательный объект обработчиков (`actions?: IContactsFormActions`), например `{ onEmailChange?: (email: string) => void; onPhoneChange?: (phone: string) => void; onSubmit?: () => void }`.

Поля:
`protected emailInput: HTMLInputElement` — поле ввода электронной почты (`input[name="email"]`).
`protected phoneInput: HTMLInputElement` — поле ввода телефона (`input[name="phone"]`).
Наследует `formElement`, `submitButton`, `errorsElement` и `formActions` от `Form`.

Сеттеры / методы:
Наследует `valid` и `errors` от `Form`.
`set email(value: string): void` — обновляет значение поля `email` (`HTMLInputElement.value`).
`set phone(value: string): void` — обновляет значение поля `phone` (`HTMLInputElement.value`).

События:
Ввод в `input[name="email"]`, ввод в `input[name="phone"]` и отправка формы (`submit`) вызывают соответствующие обработчики для передачи данных в Презентер.

##### Описание событий приложения (`AppEvents`)
Событие моделей данных:
`catalog:changed` — обновлён список товаров в `CatalogModel` (`setItems`); презентер перерисовывает карточки в `Gallery`.
`product:selected` — изменён выбранный товар в `CatalogModel` (`setSelectedProduct`); презентер открывает `Modal` с `CardPreview`.
`cart:changed` — изменён состав корзины в `CartModel` (`addItem`, `removeItem`, `clear`); презентер обновляет счётчик в `Header` и, если открыта корзина, перерисовывает `Basket`.
`buyer:changed` — обновлены или очищены данные покупателя в `BuyerModel` (`setData`, `clear`); презентер синхронизирует значения полей, ошибки и активность кнопки отправки в открытой форме (`OrderForm` или `ContactsForm`).


`card:select` — клик по карточке товара в каталоге (`CatalogCard`); презентер вызывает `catalogModel.setSelectedProduct(product)`.
`card:action` — клик по кнопке действия в детальной карточке (`CardPreview`); презентер добавляет или удаляет выбранный товар в `CartModel` и закрывает модальное окно (`modal.close()`).
`basket:open` — клик по кнопке корзины в шапке (`Header`); презентер рендерит содержимое корзины (`Basket` и карточки `BasketCard`) и открывает модальное окно.
`basket:remove` — клик по кнопке удаления позиции в корзине (`BasketCard`); презентер вызывает `cartModel.removeItem(product)`.
`order:open` — клик по кнопке «Оформить» в корзине (`Basket`); презентер рендерит первый шаг оформления (`OrderForm`) и открывает модальное окно.
`order:payment` — выбор способа оплаты (`'card'` или `'cash'`) в `OrderForm`; презентер вызывает `buyerModel.setData({ payment })`.
`order:address` — изменение поля адреса в `OrderForm`; презентер вызывает `buyerModel.setData({ address })`.
`order:submit` — отправка первого шага формы (`OrderForm`, кнопка «Далее»); при отсутствии ошибок по оплате и адресу презентер рендерит второй шаг (`ContactsForm`).
`contacts:email` — изменение поля `email` в `ContactsForm`; презентер вызывает `buyerModel.setData({ email })`.
`contacts:phone` — изменение поля `phone` в `ContactsForm`; презентер вызывает `buyerModel.setData({ phone })`.
`contacts:submit` — отправка второго шага формы (`ContactsForm`, кнопка «Оплатить»); при валидных данных презентер отправляет заказ через `ShopApi.createOrder`, очищает `CartModel` и `BuyerModel` и открывает `Modal` с `Success`.
`success:close` — клик по кнопке закрытия в окне успешного заказа (`Success`); презентер вызывает `modal.close()`.
`modal:open` — открытие модального окна (`Modal`); презентер блокирует прокрутку страницы (добавляет класс блокировки на контейнер страницы).
`modal:close` — закрытие модального окна (`Modal`); презентер снимает блокировку прокрутки страницы.

#### Презентер
Презентер связывает слой данных (модели `CatalogModel`, `CartModel`, `BuyerModel` и слой коммуникации `ShopApi`) со слоем представления (`Header`, `Gallery`, `Modal`, `Success`, `Basket`, карточки и формы) через брокер событий (`EventEmitter`).

В проекте выбран подход размещения логики презентера в основном скрипте приложения (`src/main.ts`): так как у приложения одна страница, один централизованный презентер в `main.ts` удобно координирует все события моделей и представлений без создания лишних абстракций, сохраняя слабую связанность через события и инверсию зависимостей (модели и представления не знают друг о друге и получают необходимые зависимости/обработчики извне).

Презентер не генерирует события самостоятельно — он только подписывается на события моделей и представлений, обновляет данные в моделях, вызывает методы API и перерисовывает представления при изменении состояния моделей или открытии модального окна.
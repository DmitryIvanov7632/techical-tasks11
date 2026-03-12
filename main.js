// имитация динамических серверных данных
import { items } from './data.js';

// Получаем ul секции equipment, бургерa, меню и nav
const $equipmentList = document.getElementById('equipment-list');
const $burgerBtn = document.getElementById('header-burger-btn');
const $burgerList = document.getElementById('header-burger-list');
const $headerNav = document.getElementById('header-nav');

// Глобальное состояние бургер-меню
let isMenuOpen = false;

console.log(items) //*_*debug

// Создание карточки equipment
function createCard(item) {
  const $li = document.createElement('li');
  $li.className = 'equipment-list__item';

  const $img = document.createElement('img');
  $img.src = item.img;
  $img.alt = item.title;
  $img.className = 'equipment-list__img';
  $li.appendChild($img);

  const $textContent = document.createElement('div');
  $textContent.className = 'equipment-list__content';
  $li.appendChild($textContent);

  const $title = document.createElement('h3');
  $title.className = 'equipment-list__title';
  $title.textContent = item.title;
  $textContent.appendChild($title);

  const $infoBlock = document.createElement('div');
  $infoBlock.className = 'equipment-list__info';
  $textContent.appendChild($infoBlock);

  const $infoIcon = document.createElement('img');
  $infoIcon.src = item.icon;
  $infoIcon.alt = '';
  $infoIcon.className = 'equipment-list__info-icon';
  $infoBlock.appendChild($infoIcon);

  const $infoText = document.createElement('span');
  $infoText.className = 'equipment-list__info-text';
  $infoText.textContent = item.info;
  $infoBlock.appendChild($infoText);

  const $button = document.createElement('a');
  $button.href = '#';
  $button.className = 'equipment-list__button __section_btn';
  $button.textContent = item.buttonText;
  $textContent.appendChild($button);

  return $li;
};

// Рендер карточек
items.forEach(item => {
  $equipmentList.appendChild(createCard(item));
});

// обработка кликов по кнопке меню
$burgerBtn.addEventListener('click', (e) => {
    e.stopPropagation;
    toggleMenu();
});

//обработка кликов вне окна
const handleClickOutside = (e) => {
    !$headerNav.contains(e.target) && !$burgerBtn.contains(e.target) && toggleMenu();
};

// Закрытие/открытие меню
// Добавление/удаления прослушивателя внешних кликов
const toggleMenu = () => {
    isMenuOpen = !isMenuOpen;

    $burgerBtn.classList.toggle('header__burger_open');
    $headerNav.classList.toggle('header__nav_open');

    isMenuOpen
        ? document.addEventListener('click', handleClickOutside)
        : document.removeEventListener('click', handleClickOutside);
};



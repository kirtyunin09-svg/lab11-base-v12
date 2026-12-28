'use strict';

/* ============================================================
    Лабораторная работа №11. Вариант 12 (базовый уровень).
    Список датчиков с порогами: добавление, удаление, счётчик.
    ============================================================ */

/* --- 1. Выбор элементов --- */
// getElementById — по уникальному id
const mainTitle = document.getElementById('main-title');
const sensorList = document.getElementById('sensor-list');
const sensorCounterEl = document.getElementById('sensor-counter');
const selectionResults = document.getElementById('selection-results');

// getElementsByClassName — живая HTMLCollection
const sensorCardsByClass = document.getElementsByClassName('sensor-card');

// querySelector — первый элемент по CSS-селектору
const firstSensorCard = document.querySelector('.sensor-card');

// querySelectorAll — статическая NodeList
const allSensorCards = document.querySelectorAll('.sensor-card');

/* --- Константы предметной области --- */
const SENSOR_NAME_PREFIX = 'Датчик';
const VALUE_UNIT = 'ед.';
const THRESHOLD_UNIT = 'ед.';
const MAX_RANDOM_VALUE = 100;

/* --- Счётчик созданных датчиков --- */
let sensorCounter = 0;

/* --- Демонстрация результатов выбора --- */
function renderSelectionResults() {
    const results = [
        `getElementById: найден "${mainTitle.textContent}"`,
        `getElementsByClassName: карточек — ${sensorCardsByClass.length}`,
        `querySelector: первый — "${firstSensorCard.querySelector('.sensor-card__name').textContent}"`,
        `querySelectorAll: карточек — ${allSensorCards.length}`,
    ];

    results.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        selectionResults.appendChild(li);
    });
}

/* --- Обновление счётчика количества датчиков --- */
function updateCounter() {
    const count = sensorList.querySelectorAll('.sensor-card').length;
    sensorCounterEl.textContent = `Количество датчиков: ${count}`;
}

/* --- Создание карточки датчика с порогом --- */
function createSensorCard(name, value, threshold) {
    // Создание элемента
    const article = document.createElement('article');
    article.className = 'sensor-card sensor-card--new';

    // Заголовок
    const title = document.createElement('h3');
    title.className = 'sensor-card__name';
    title.textContent = name;

    // Значение — через текстовый узел (createTextNode)
    const valueEl = document.createElement('p');
    valueEl.className = 'sensor-card__value';
    const valueText = document.createTextNode(value);
    valueEl.appendChild(valueText);

    // Порог
    const thresholdEl = document.createElement('p');
    thresholdEl.className = 'sensor-card__threshold';
    thresholdEl.textContent = `Порог: ${threshold}`;

    // Сборка карточки
    article.appendChild(title);
    article.appendChild(valueEl);
    article.appendChild(thresholdEl);

    return article;
}

/* --- Генерация случайного показания --- */
function generateRandomValue() {
    return `${(Math.random() * MAX_RANDOM_VALUE).toFixed(1)} ${VALUE_UNIT}`;
}

/* --- Генерация порога (чуть выше показания) --- */
function generateThreshold() {
    return `${(Math.random() * MAX_RANDOM_VALUE + 20).toFixed(1)} ${THRESHOLD_UNIT}`;
}

/* --- 2. Добавление в конец — appendChild --- */
document.getElementById('btn-add-end').addEventListener('click', () => {
    sensorCounter += 1;
    const card = createSensorCard(
        `${SENSOR_NAME_PREFIX} ${sensorCounter}`,
        generateRandomValue(),
        generateThreshold()
    );
    sensorList.appendChild(card);
    updateCounter();
});

/* --- 3. Добавление в начало — insertBefore --- */
document.getElementById('btn-add-start').addEventListener('click', () => {
    sensorCounter += 1;
    const card = createSensorCard(
        `${SENSOR_NAME_PREFIX} ${sensorCounter}`,
        generateRandomValue(),
        generateThreshold()
    );
    const firstChild = sensorList.firstElementChild;
    // Если список пуст, insertBefore(card, null) добавит в конец
    sensorList.insertBefore(card, firstChild);
    updateCounter();
});

/* --- 4. Удаление последнего — remove() --- */
document.getElementById('btn-remove-last').addEventListener('click', () => {
    const lastCard = sensorList.lastElementChild;
    if (lastCard) {
        lastCard.remove();
        updateCounter();
    }
});

/* --- 5. Удаление первого — removeChild() --- */
document.getElementById('btn-remove-first').addEventListener('click', () => {
    const firstChild = sensorList.firstElementChild;
    if (firstChild) {
        sensorList.removeChild(firstChild);
        updateCounter();
    }
});

/* --- Инициализация --- */
renderSelectionResults();
updateCounter();

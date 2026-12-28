# Лабораторная работа №11 — Вариант 12 (базовый уровень)

## Тема
Работа с DOM. Создание и удаление элементов.

## Предметная область
Список датчиков с порогами: добавление, удаление, отображение количества.

## Что демонстрируется
- Выбор элементов: `getElementById`, `getElementsByClassName`, `querySelector`, `querySelectorAll`.
- Создание элементов: `createElement`, `createTextNode`.
- Добавление: `appendChild` (в конец), `insertBefore` (в начало).
- Удаление: `remove()` (последний), `removeChild()` (первый).
- Подсчёт количества датчиков на странице.

## Структура
lab11-base-v12/
├── index.html
├── css/styles.css
├── js/main.js
└── README.md

## Запуск
Открыть `index.html` в браузере (Яндекс Браузер / Google Chrome).

## Проверка
1. В блоке «Демонстрация выбора элементов» выводятся результаты всех четырёх методов выбора.
2. «Добавить в конец» — новая карточка в конце (`appendChild`).
3. «Добавить в начало» — новая карточка первой (`insertBefore`).
4. «Удалить последний» — удаление через `remove()`.
5. «Удалить первый» — удаление через `removeChild()`.
6. Счётчик «Количество датчиков» обновляется после каждой операции.

## Git
```bash
git init
git add .
git commit -m "Лабораторная 11: вариант 12 (базовый) — структура и стили"
git commit -m "Реализован выбор элементов DOM"
git commit -m "Реализованы createElement, createTextNode, appendChild, insertBefore"
git commit -m "Реализованы remove и removeChild, счётчик датчиков"
git branch -M main
git remote add origin <URL_РЕПОЗИТОРИЯ>
git push -u origin main

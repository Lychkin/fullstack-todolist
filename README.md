# ToDoList — Fullstack приложение (React + Node.js + MySQL)
Простое одностраничное ToDo-приложение с фронтендом на **React** и бэкендом на **Node.js + Express**, использующее **MySQL** для хранения данных.

Проект реализует полный CRUD-функционал и демонстрирует базовую архитектуру fullstack-приложения.

## Функциональность
### Frontend (React)
- Отображение списка задач
- Добавление новой задачи
- Удаление задачи
- Редактирование задачи (через модальное окно)
- Поиск / фильтрация задач
- SPA (Single Page Application)
- Ванильный CSS (тёмная цветовая схема)

### Backend (Node.js + Express)
- REST API
- CRUD-операции для задач
- Подключение к MySQL
- CORS
- JSON API

## Стек технологий
**Frontend**
- React (Create React App)
- JavaScript (ES6+)
- Vanilla CSS

**Backend**
- Node.js
- Express
- MySQL
- mysql2
- dotenv
- cors

# Установка и запуск
## Предварительные требования
- Node.js (LTS)
- MySQL

## База данных
Создай базу данных и таблицу:
```SQL
CREATE DATABASE todolist;
USE todolist;

CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  text VARCHAR(255) NOT NULL
);
```

## Backend
Установка
```cmd
cd backend
npm install
```
Настройка .env
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=todolist
```
Запуск сервера: `npm run dev`

Backend будет доступен по адресу http://localhost:5000
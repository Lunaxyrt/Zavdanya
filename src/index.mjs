// Node.js це платформа для виконання JavaScript-коду на сервері яка дозволяє використовувати JavaScript не тільки в браузері але й для бекенду
// Express.js це фреймворк для Node.js який спрощує створення веб додатків і API
// npm це менеджер пакетів для JavaScript який автоматично встановлюється разом із середовищем виконання Node.js
// Nodemon це утиліта (інструмент) для Node.js яка автоматично перезапускає сервер коли ти змінюєш код
// напишіть це 
import express from 'express';

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(PORT, () => {
    console.log(`Running on Port ${PORT}`);
}); 

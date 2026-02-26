const express = require('express'); 
const { Script } = require('node:vm');
const app = express(); 
const PORT = 3000; 
app.use(express.json());


// Эхо-эндпоинт
app.get('/echo', (req, res) => {
    const text = req.query.text;

    res.json({
        text: text || ""
    });
});

// Длина строки
app.get('/length', (req, res) => {
    const text = req.query.text || ""

    res.json({
        length: text.length
    });
});

// 3

app.get('/reverse', (req, res) => {
    const text = req.query.text || "";

    const reversed = text.split('').reverse().join('');

    res.json({
        reversed: reversed
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// 4. Верхний и нижний регистр
app.get('/case', (req, res) => {
    const { text = "", type } = req.query;

    if (type === "upper") {
        return res.json({ result: text.toUpperCase() });
    }
    if (type === "lower") {
        return res.json({ result: text.toLowerCase() });
    }

    res.status(400).json({ error: "type должен быть upper или lower" });
});


// 5. Подсчёт символов
app.get('/count-chars', (req, res) => {
    const { text = "", char } = req.query;

    if (!char) {
        return res.status(400).json({ error: "Не указан char" });
    }

    const count = text.split('').filter(c => c === char).length;

    res.json({ count });
});


// 6. Удаление пробелов (POST)
app.post('/trim', (req, res) => {
    const { text = "" } = req.body;

    res.json({
        trimmed: text.trim()
    });
});


// 7. Замена подстроки (PUT)
app.put('/replace', (req, res) => {
    const { text = "", search = "", replace = "" } = req.body;

    const result = text.split(search).join(replace);

    res.json({ result });
});


// 8. Проверка палиндрома
app.get('/palindrome', (req, res) => {
    const text = (req.query.text || "")
        .toLowerCase()
        .replace(/\s+/g, '');

    const reversed = text.split('').reverse().join('');

    res.json({
        isPalindrome: text === reversed
    });
});


// 9. Разбиение на слова
app.get('/words', (req, res) => {
    const text = req.query.text || "";

    const words = text.trim().split(/\s+/);

    res.json({ words });
});


// 10. Склейка строк (POST)
app.post('/concat', (req, res) => {
    const { strings = [], separator = " " } = req.body;

    const result = strings.join(separator);

    res.json({ result });
});


// 11. Шифр Цезаря
app.get('/caesar', (req, res) => {
    let { text = "", shift = 0, action = "encode" } = req.query;

    shift = parseInt(shift);

    if (action === "decode") shift = -shift;

    const result = text.replace(/[a-zA-Z]/g, (char) => {
        const base = char <= 'Z' ? 65 : 97;
        return String.fromCharCode(
            (char.charCodeAt(0) - base + shift + 26) % 26 + base
        );
    });

    res.json({ result });
});


// 12. Статистика символов
app.get('/char-stats', (req, res) => {
    const text = (req.query.text || "").toLowerCase();

    const stats = {};

    for (let char of text) {
        stats[char] = (stats[char] || 0) + 1;
    }

    res.json({ stats });
});


// 13. Валидация email
app.get('/validate-email', (req, res) => {
    const email = req.query.email || "";

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    res.json({
        isValid: regex.test(email)
    });
});


// 14. Генератор случайных строк
app.get('/random-string', (req, res) => {
    let { length = 10, charset } = req.query;

    length = parseInt(length);

    charset = charset || "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
        result += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    res.json({ randomString: result });
});


// 15. Regex replace (PUT)
app.put('/regex-replace', (req, res) => {
    const { text = "", pattern = "", replacement = "" } = req.body;

    try {
        const regex = new RegExp(pattern, "g");
        const result = text.replace(regex, replacement);

        res.json({ result });
    } catch (error) {
        res.status(400).json({ error: "Неверное регулярное выражение" });
    }
});


app.listen(PORT, () => {
    console.log(`Server запущен на http://localhost:${PORT}`);
});
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let products = [
    { id: 1, name: 'Плюшевая игрушка Hello Kitty', price: 1500 },
    { id: 2, name: 'Конструктор LEGO', price: 3500 }
];

app.get('/', (req, res) => {
    res.send('API для управления товарами ');
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) return res.status(404).json({ error: 'Товар не найден' });
    res.json(product);
});

app.post('/products', (req, res) => {
    const { name, price } = req.body;
    if (!name || !price) return res.status(400).json({ error: 'Укажите name и price' });
    
    const newProduct = {
        id: Date.now(),
        name,
        price: Number(price)
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.patch('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) return res.status(404).json({ error: 'Товар не найден' });
    
    const { name, price } = req.body;
    if (name) product.name = name;
    if (price) product.price = Number(price);
    
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id != req.params.id);
    res.json({ message: 'Товар удалён' });
});

app.listen(port, () => {
    console.log(`Сервер запущен: http://localhost:${port}`);
});
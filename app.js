const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const { nanoid } = require('nanoid');
const cors = require('cors');

const app = express();
const port = 3000;

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Интернет-магазина товаров',
      version: '1.0.0',
      description: 'REST API для управления товарами интернет-магазина',
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: 'Локальный сервер',
      },
    ],
  },
  apis: ['./app.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use(express.json());
app.use('/images', express.static('images'));
app.use(cors({
  origin: "http://localhost:3001",
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - quantity
 *       properties:
 *         id:
 *           type: string
 *           description: Автоматически сгенерированный уникальный ID товара
 *         name:
 *           type: string
 *           description: Название товара
 *         category:
 *           type: string
 *           description: Категория товара
 *         description:
 *           type: string
 *           description: Описание товара
 *         price:
 *           type: number
 *           description: Цена товара в рублях
 *         quantity:
 *           type: integer
 *           description: Количество на складе
 *         rating:
 *           type: number
 *           description: Рейтинг товара (0-5)
 *       example:
 *         id: "abc123"
 *         name: "Плюшевая игрушка Hello Kitty"
 *         category: "Игрушки"
 *         description: "Мягкая плюшевая игрушка"
 *         price: 1500
 *         quantity: 25
 *         rating: 4.8
 */


let products = [
  {
    id: nanoid(6),
    name: 'Плюшевая игрушка Hello Kitty',
    category: 'Игрушки',
    description: 'Мягкая плюшевая игрушка Hello Kitty',
    price: 1500,
    quantity: 25,
    rating: 4.8,
    image: '/images/plyush-kitti.jpg'
  },
  {
    id: nanoid(6),
    name: 'Плюшевый котик',
    category: 'Игрушки',
    description: 'Милый плюшевый котик',
    price: 2500,
    quantity: 15,
    rating: 4.9,
    image: '/images/plyush-kotik.jpg'
  },
  {
    id: nanoid(6),
    name: 'Конструктор LEGO Холодное сердце',
    category: 'Конструкторы',
    description: 'Набор LEGO Замок',
    price: 35000,
    quantity: 10,
    rating: 4.7,
    image: '/images/lego-frozen.jpg'
  },
  {
    id: nanoid(6),
    name: 'Мягкая игрушка Зайчик',
    category: 'Игрушки',
    description: 'Милый плюшевый зайчик',
    price: 800,
    quantity: 50,
    rating: 4.5,
    image: '/images/zaychik.jpg'
  },
  {
    id: nanoid(6),
    name: 'Монополия',
    category: 'Настольные игры',
    description: 'Настольная игра, чтобы лишиться друзей',
    price: 1200,
    quantity: 30,
    rating: 5.0,
    image: '/images/monopoly.jpg'
  },
  {
    id: nanoid(6),
    name: 'Бункер',
    category: 'Настольные игры',
    description: 'Настольная игра, чтобы лишиться друзей 2.0',
    price: 600,
    quantity: 40,
    rating: 5.0,
    image: '/images/bunker.jpg'
  },
  {
    id: nanoid(6),
    name: 'Monster High Клодин Вульф',
    category: 'Куклы',
    description: 'Коллекция 13 желаний',
    price: 25000,
    quantity: 20,
    rating: 5.0,
    image: '/images/monster-high.jpg'
  },
  {
    id: nanoid(6),
    name: 'Машинка Hot Wheels',
    category: 'Игрушки',
    description: 'Гоночная машинка',
    price: 1000,
    quantity: 100,
    rating: 4.7,
    image: '/images/mashinka.jpg'
  },
  {
    id: nanoid(6),
    name: 'Футболка с Hello Kitty',
    category: 'Одежда',
    description: 'Супер крутая футболка',
    price: 1950,
    quantity: 35,
    rating: 4.9,
    image: '/images/futbolka.jpg'
  },
  {
    id: nanoid(6),
    name: 'Розовая укулеле',
    category: 'Инструменты',
    description: 'Розовая укулеле для начинающих',
    price: 4500,
    quantity: 45,
    rating: 4.8,
    image: '/images/ukulele.jpg'
  }
];


app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}][${req.method}] ${res.statusCode} ${req.path}`);
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
      console.log('Body:', req.body);
    }
  });
  next();
});


function findProductOr404(id, res) {
  const product = products.find(p => p.id == id);
  if (!product) {
    res.status(404).json({ error: "Товар не найден" });
    return null;
  }
  return product;
}

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создает новый товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - quantity
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               quantity:
 *                 type: integer
 *               rating:
 *                 type: number
 *     responses:
 *       201:
 *         description: Товар успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Ошибка валидации данных
 */


app.post("/api/products", (req, res) => {
  const { name, category, description, price, quantity, rating } = req.body;
  
  if (!name || !price || !quantity) {
    return res.status(400).json({ error: "Укажите name, price и quantity" });
  }

  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    category: category || 'Без категории',
    description: description || '',
    price: Number(price),
    quantity: Number(quantity),
    rating: rating || 0
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});


/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Возвращает список всех товаров
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */

app.get("/api/products", (req, res) => {
  res.json(products);
});


/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получает товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       200:
 *         description: Данные товара
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */

app.get("/api/products/:id", (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Обновляет данные товара
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               quantity:
 *                 type: integer
 *               rating:
 *                 type: number
 *     responses:
 *       200:
 *         description: Обновленный товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */

app.patch("/api/products/:id", (req, res) => {
  const id = req.params.id;
  const product = findProductOr404(id, res);
  if (!product) return;

  const { name, category, description, price, quantity, rating } = req.body;

  if (name !== undefined) product.name = name.trim();
  if (category !== undefined) product.category = category;
  if (description !== undefined) product.description = description;
  if (price !== undefined) product.price = Number(price);
  if (quantity !== undefined) product.quantity = Number(quantity);
  if (rating !== undefined) product.rating = Number(rating);

  res.json(product);
});


/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удаляет товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       204:
 *         description: Товар успешно удален
 *       404:
 *         description: Товар не найден
 */

app.delete("/api/products/:id", (req, res) => {
  const exists = products.some(p => p.id === req.params.id);
  if (!exists) return res.status(404).json({ error: "Товар не найден" });

  products = products.filter(p => p.id !== req.params.id);
  res.status(204).send();
});


app.get('/', (req, res) => {
  res.json({
    message: 'API Интернет-магазина товаров',
    version: '1.0.0',
    docs: 'http://localhost:3000/api-docs'
  });
});


app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});


app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});


app.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`);
});


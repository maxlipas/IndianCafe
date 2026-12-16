require('dotenv').config()
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const { Pool } = require('pg')
const jwt = require('jsonwebtoken')

const app = express()
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
const PORT = 3000
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
})
app.get('/api/images', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM images')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/menu-items', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM menu_items ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/offers-reviews', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM offers_reviews ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/recipes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM recipes ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/promo-offers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM promo_offers ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/appetizers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM appetizers ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/main-courses', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM main_courses ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/biryanis', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM biryanis ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/desserts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM desserts ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
const JWT_SECRET = process.env.JWT_SECRET || 'my_super_secret_123';

// РЕГИСТРАЦИЯ
app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Заполни все поля' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO public.users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
            [name, email, hashedPassword]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('ОШИБКА:', error);
        res.status(500).json({ error: 'Такой email уже зарегистрирован или ошибка БД' });
    }
});

// АВТОРИЗАЦИЯ (ВХОД)
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Введите email и пароль' });
    }

    try {
        const result = await pool.query(
            'SELECT id, name, email, password FROM public.users WHERE email = $1',
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        const user = result.rows[0];
        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        const token = jwt.sign(
            { id: user.id, name: user.name, email: user.email },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
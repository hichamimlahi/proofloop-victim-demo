'use strict';

const express = require('express');

const app = express();
app.use(express.json());

const items = [{ id: 1, name: 'Café', price: 10 }, { id: 2, name: 'Thé', price: 6 }];

function computeTotal(list) {
  return list.reduce((sum, item) => sum + item.price * (item.qty ?? 1), 0);
}

function applyDiscount(total, pct) {
  return total - total * (pct / 100);
}

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/items', (_req, res) => res.json(items));
app.post('/total', (req, res) => res.json({ total: computeTotal(req.body.items || []) }));

module.exports = { app, computeTotal, applyDiscount };

if (require.main === module) app.listen(3000, () => console.log('API sur :3000'));

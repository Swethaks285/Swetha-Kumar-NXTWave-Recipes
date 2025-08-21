const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// GET /api/recipes (paginated, sorted by rating)
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const total = await Recipe.countDocuments();
  const data = await Recipe.find()
    .sort({ rating: -1 })
    .skip(skip)
    .limit(limit);
  res.json({ page, limit, total, data });
});

// GET /api/recipes/search
router.get('/search', async (req, res) => {
  const { calories, title, cuisine, total_time, rating } = req.query;
  const query = {};
  if (title) query.title = { $regex: title, $options: 'i' };
  if (cuisine) query.cuisine = cuisine;
  if (total_time) {
    const match = total_time.match(/(<=|>=|=|<|>)(\d+)/);
    if (match) {
      const op = match[1], val = Number(match[2]);
      query.total_time = { [op === '=' ? '$eq' : op === '<=' ? '$lte' : op === '>=' ? '$gte' : op === '<' ? '$lt' : '$gt']: val };
    }
  }
  if (rating) {
    const match = rating.match(/(<=|>=|=|<|>)(\d+(\.\d+)?)/);
    if (match) {
      const op = match[1], val = Number(match[2]);
      query.rating = { [op === '=' ? '$eq' : op === '<=' ? '$lte' : op === '>=' ? '$gte' : op === '<' ? '$lt' : '$gt']: val };
    }
  }
  if (calories) {
    const match = calories.match(/(<=|>=|=|<|>)(\d+)/);
    if (match) {
      const op = match[1], val = Number(match[2]);
      query['nutrients.calories'] = { [op === '=' ? '$eq' : op === '<=' ? '$lte' : op === '>=' ? '$gte' : op === '<' ? '$lt' : '$gt']: val };
    }
  }
  const data = await Recipe.find(query).sort({ rating: -1 });
  res.json({ data });
});

module.exports = router;

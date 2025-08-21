const fs = require('fs');
const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');
require('dotenv').config();

async function importRecipes() {
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  const data = JSON.parse(fs.readFileSync('../US_recipes.json'));
  const recipes = Object.values(data).map(recipe => ({
    ...recipe,
    rating: isNaN(recipe.rating) ? null : recipe.rating,
    prep_time: isNaN(recipe.prep_time) ? null : recipe.prep_time,
    cook_time: isNaN(recipe.cook_time) ? null : recipe.cook_time,
    total_time: isNaN(recipe.total_time) ? null : recipe.total_time,
  }));
  await Recipe.deleteMany({});
  await Recipe.insertMany(recipes);
  console.log('Recipes imported');
  process.exit();
}

importRecipes();

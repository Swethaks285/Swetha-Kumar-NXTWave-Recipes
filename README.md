# API Testing

## Sample Requests and Responses

### 1. Get Paginated Recipes

**Request:**

```
GET /api/recipes?page=1&limit=10
```

**Response:**

```json
{
   "page": 1,
   "limit": 10,
   "total": 8450,
   "data": [
      {
         "_id": "64e3c1f2a1b2c3d4e5f6a7b8",
         "title": "Apple Pie",
         "calories": 350,
         "rating": 4.7,
         "ingredients": ["apples", "flour", "sugar", "butter"],
         "instructions": "..."
      },
      // ...more recipes...
   ]
}
```

### 2. Search Recipes

**Request:**

```
GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5
```

**Response:**

```json
{
   "data": [
      {
         "_id": "64e3c1f2a1b2c3d4e5f6a7b8",
         "title": "Apple Pie",
         "calories": 350,
         "rating": 4.7,
         "ingredients": ["apples", "flour", "sugar", "butter"],
         "instructions": "..."
      },
      // ...more recipes matching the criteria...
   ]
}
```
# Recipe Data Collection and API

## Setup

### Backend

1. Install dependencies:
   ```
   cd backend
   npm install
   ```
2. Set up `.env` with your MongoDB URI.
3. Import data:
   ```
   node scripts/import_recipes.js
   ```
4. Start server:
   ```
   npm start
   ```

### Frontend

1. Install dependencies:
   ```
   cd frontend
   npm install
   ```
2. Start React app:
   ```
   npm start
   ```

## API Endpoints

- `GET /api/recipes?page=1&limit=10`
- `GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5`

## Testing

Use Postman or curl to test endpoints.

## Database

- MongoDB, collection: `recipes`
- Import script: `backend/scripts/import_recipes.js`

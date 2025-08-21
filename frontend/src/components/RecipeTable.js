import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Rating from 'react-rating-stars-component';
import RecipeDrawer from './RecipeDrawer';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Drawer, TextField, Select, MenuItem, InputBase } from '@material-ui/core';

const API_URL = 'http://localhost:5000/api/recipes';

const RecipeTable = () => {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({ title: '', cuisine: '', rating: '', total_time: '', calories: '' });

  useEffect(() => {
    axios.get(`${API_URL}?page=${page}&limit=${limit}`).then(res => {
      setRecipes(res.data.data);
      setTotal(res.data.total);
    });
  }, [page, limit]);

  const handleFilter = async () => {
    const params = Object.entries(filters)
      .filter(([k, v]) => v)
      .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
      .join('&');
    const url = params ? `${API_URL}/search?${params}` : `${API_URL}?page=${page}&limit=${limit}`;
    const res = await axios.get(url);
    setRecipes(res.data.data);
    setTotal(res.data.total || res.data.data.length);
  };

  return (
    <div className="p-4 rounded-xl shadow-xl bg-card bg-opacity-90">
      <div className="flex flex-wrap gap-2 mb-4 justify-center items-center">
  <TextField label="Title" value={filters.title} onChange={e => setFilters(f => ({ ...f, title: e.target.value }))} onBlur={handleFilter} style={{width:120}} />
  <TextField label="Cuisine" value={filters.cuisine} onChange={e => setFilters(f => ({ ...f, cuisine: e.target.value }))} onBlur={handleFilter} style={{width:140}} />
        <TextField label="Rating (e.g. >=4.5)" value={filters.rating} onChange={e => setFilters(f => ({ ...f, rating: e.target.value }))} onBlur={handleFilter} />
        <TextField label="Total Time (e.g. <=60)" value={filters.total_time} onChange={e => setFilters(f => ({ ...f, total_time: e.target.value }))} onBlur={handleFilter} />
        <div className="flex items-center">
          <TextField label="Calories (e.g. <=400)" value={filters.calories} onChange={e => setFilters(f => ({ ...f, calories: e.target.value }))} onBlur={handleFilter} />
          <Select
            value={limit}
            onChange={e => setLimit(e.target.value)}
              input={<InputBase disableUnderline className="bg-transparent p-0 m-0 border-none" style={{fontWeight:400,fontSize:16,border:'none',boxShadow:'none',outline:'none',minWidth:24}} />}
            size="small"
            className="ml-2 bg-transparent shadow-none border-none outline-none focus:outline-none align-middle"
            displayEmpty
            inputProps={{ 'aria-label': 'Results per page', style: { border: 'none', boxShadow: 'none', outline: 'none', minWidth: 24, width: 'auto', textAlign: 'center', background: 'transparent', textDecoration: 'none' } }}
            style={{ minWidth: 24, width: 'auto', textAlign: 'center', background: 'transparent', alignSelf: 'center', border: 'none', boxShadow: 'none', outline: 'none', textDecoration: 'none', verticalAlign: 'middle' }}
            MenuProps={{ PaperProps: { style: { marginTop: 32 } } }}
          >
            {[15, 20, 30, 40, 50].map(n => <MenuItem key={n} value={n} style={{textAlign:'center', fontWeight:400, fontSize:16, textDecoration:'none', borderBottom:'none', border:'none', minWidth:24, verticalAlign:'middle'}}>{n}</MenuItem>)}
          </Select>
        </div>
      </div>
      <TableContainer component={Paper} className="rounded-lg shadow-lg border border-primary">
        <Table className="bg-white rounded-lg">
          <TableHead>
            <TableRow className="bg-primary text-white">
              <TableCell className="!text-white font-bold">Title</TableCell>
              <TableCell className="!text-white font-bold">Cuisine</TableCell>
              <TableCell className="!text-white font-bold">Rating</TableCell>
              <TableCell className="!text-white font-bold">Total Time</TableCell>
              <TableCell className="!text-white font-bold">Serves</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recipes.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-accent font-semibold py-8">No results found</TableCell>
              </TableRow>
            )}
            {recipes.map(recipe => (
              <TableRow key={recipe._id} hover onClick={() => setSelectedRecipe(recipe)} className="cursor-pointer transition hover:bg-primary/10">
                <TableCell className="font-semibold">{recipe.title.length > 30 ? recipe.title.slice(0, 30) + '...' : recipe.title}</TableCell>
                <TableCell>{recipe.cuisine}</TableCell>
                <TableCell>
                  <Rating value={recipe.rating || 0} edit={false} isHalf={true} size={22} activeColor="#f59e42" />
                </TableCell>
                <TableCell>{recipe.total_time}</TableCell>
                <TableCell>{recipe.serves}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className="px-4 py-2 rounded-lg bg-primary text-white font-semibold disabled:bg-gray-300 transition"
        >Prev</button>
        <span className="font-semibold text-primary">Page {page} of {Math.ceil(total / limit)}</span>
        <button
          disabled={page * limit >= total}
          onClick={() => setPage(p => p + 1)}
          className="px-4 py-2 rounded-lg bg-accent text-white font-semibold disabled:bg-gray-300 transition"
        >Next</button>
      </div>
      <Drawer anchor="right" open={!!selectedRecipe} onClose={() => setSelectedRecipe(null)}>
        {selectedRecipe && <RecipeDrawer recipe={selectedRecipe} />}
      </Drawer>
    </div>
  );
};

export default RecipeTable;

import React from 'react';
import RecipeTable from './components/RecipeTable';


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent">
      <div className="max-w-5xl mx-auto py-8">
        <h1 className="text-4xl font-extrabold text-header mb-6 text-center drop-shadow-lg">🍽️ Recipe Explorer</h1>
        <RecipeTable />
      </div>
    </div>
  );
}

export default App;

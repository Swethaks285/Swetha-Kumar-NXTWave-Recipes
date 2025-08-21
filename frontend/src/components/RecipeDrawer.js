import React, { useState } from 'react';

const nutrientFields = [
  'calories', 'carbohydrateContent', 'cholesterolContent', 'fiberContent',
  'proteinContent', 'saturatedFatContent', 'sodiumContent', 'sugarContent', 'fatContent'
];

const RecipeDrawer = ({ recipe }) => {
  const [expand, setExpand] = useState(false);
  return (
    <div className="w-96 p-6 bg-gradient-to-br from-primary to-accent text-white min-h-full relative">
      <h2 className="text-2xl font-extrabold mb-1 drop-shadow-lg">{recipe.title}</h2>
      <div className="text-lg text-accent mb-4 font-semibold">{recipe.cuisine}</div>
      <div className="mb-3"><span className="font-bold">Description:</span> <span className="text-white/90">{recipe.description}</span></div>
      <div className="mb-3"><span className="font-bold">Total Time:</span> <span className="text-white/90">{recipe.total_time}</span></div>
      <button
        className={`mb-2 px-4 py-2 rounded-lg font-bold shadow-lg transition focus:outline-none 
          ${expand 
            ? 'bg-gradient-to-r from-accent to-primary text-white scale-105' 
            : 'bg-gradient-to-r from-primary to-accent text-white hover:scale-105'}
        `}
        onClick={() => setExpand(e => !e)}
      >
        {expand ? 'Hide Prep/Cook Time' : 'Show Prep/Cook Time'}
      </button>
      {expand && (
        <div className="mb-3">
          <div><span className="font-bold">Prep Time:</span> <span className="text-white/90">{recipe.prep_time}</span></div>
          <div><span className="font-bold">Cook Time:</span> <span className="text-white/90">{recipe.cook_time}</span></div>
        </div>
      )}
      <div className="mt-4">
        <span className="font-bold">Nutrients:</span>
        <table className="w-full text-sm mt-2 bg-white/10 rounded-lg">
          <tbody>
            {nutrientFields.map(field => (
              <tr key={field}>
                <td className="font-medium text-accent py-1 px-2">{field}</td>
                <td className="py-1 px-2">{recipe.nutrients?.[field]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecipeDrawer;

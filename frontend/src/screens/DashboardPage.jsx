import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { PlusIcon } from '@heroicons/react/24/solid';

const DashboardPage = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const data = await apiService.get('/recipes');
        setRecipes(data || []);
      } catch (err) {
        setError('Failed to fetch recipes.');
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
       <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
           <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
            <Button href="/recipes/new">
                <PlusIcon className="h-5 w-5 mr-2" />
                Add Recipe
            </Button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Community Recipes</h2>
          {loading && <p>Loading recipes...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {!loading && !error && (
            recipes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map(recipe => (
                  <Card key={recipe.id} className="flex flex-col">
                     <img src={recipe.imageUrl || 'https://placehold.co/600x400/3B82F6/FFFFFF?text=Recipe'} alt={recipe.title} className="w-full h-48 object-cover rounded-t-lg" />
                     <div className="p-4 flex-grow flex flex-col">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{recipe.title}</h3>
                        <p className="text-gray-600 text-sm flex-grow">{recipe.description.substring(0, 100)}...</p>
                        <div className="mt-4">
                            <Button href={`/recipes/${recipe.id}`} variant="outline" size="sm">View Recipe</Button>
                        </div>
                     </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p>No recipes found. Be the first to add one!</p>
            )
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
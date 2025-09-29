import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchPokemons } from '../../api/pokeApi';
import PokemonCard from './PokemonCard';

const PokemonSearch = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const performSearch = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const searchResults = await searchPokemons(query);
        setResults(searchResults);
      } catch (err) {
        setError(err.message || 'Failed to search Pokemon');
        console.error('Error searching Pokemon:', err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Search Results</h2>
      <p className="mb-6 text-gray-600">
        {query ? `Results for "${query}"` : 'Please enter a search term'}
      </p>
      
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="border rounded-lg p-4 shadow-md animate-pulse bg-gray-100 h-64">
              <div className="h-32 w-32 mx-auto bg-gray-300 rounded-full mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto"></div>
            </div>
          ))}
        </div>
      )}
      
      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg">
          <p>Error during search: {error}</p>
        </div>
      )}
      
      {!loading && !error && results.length === 0 && query && (
        <div className="p-4 bg-yellow-100 text-yellow-800 rounded-lg">
          <p>No Pokemon found matching "{query}"</p>
        </div>
      )}
      
      {!loading && !error && results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((pokemon) => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PokemonSearch;
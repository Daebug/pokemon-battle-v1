import { useState, useEffect } from 'react';
import { fetchPokemons } from '../../api/pokeApi';
import PokemonCard from './PokemonCard';

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const limit = 12; // Number of Pokemon per page

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const offset = (page - 1) * limit;
        const response = await fetchPokemons(limit, offset);
        
        setPokemons(response.results);
        setTotalPages(Math.ceil(response.count / limit));
      } catch (err) {
        setError(err.message || 'Failed to load Pokemon list');
        console.error('Error loading Pokemon list:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPokemons();
  }, [page]);

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Pokemon Collection</h2>
      
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(limit)].map((_, index) => (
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
          <p>Error loading Pokemon list: {error}</p>
          <button 
            onClick={() => setPage(1)}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}
      
      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {pokemons.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
          </div>
          
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={handlePrevPage}
              disabled={page === 1}
              className={`px-4 py-2 rounded ${
                page === 1
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-pokemon-blue text-white hover:bg-blue-700'
              }`}
            >
              Previous
            </button>
            
            <span className="px-4 py-2">
              Page {page} of {totalPages}
            </span>
            
            <button
              onClick={handleNextPage}
              disabled={page === totalPages}
              className={`px-4 py-2 rounded ${
                page === totalPages
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-pokemon-blue text-white hover:bg-blue-700'
              }`}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default PokemonList;
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fetchPokemonByNameOrId } from '../../api/pokeApi';
import { useTeam } from '../../context/TeamContext';

// Type colors for the card backgrounds
const typeColors = {
  normal: 'bg-gray-300',
  fire: 'bg-red-400',
  water: 'bg-blue-400',
  electric: 'bg-yellow-300',
  grass: 'bg-green-400',
  ice: 'bg-blue-200',
  fighting: 'bg-red-600',
  poison: 'bg-purple-400',
  ground: 'bg-yellow-600',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-400',
  bug: 'bg-green-500',
  rock: 'bg-yellow-700',
  ghost: 'bg-purple-600',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-700',
  steel: 'bg-gray-400',
  fairy: 'bg-pink-300',
};

const PokemonCard = ({ pokemon, showAddButton = true }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { team, addPokemonToTeam, error: teamError } = useTeam();

  useEffect(() => {
    const loadDetails = async () => {
      try {
        // If we already have complete pokemon data
        if (pokemon.id && pokemon.sprites) {
          setDetails(pokemon);
          setLoading(false);
          return;
        }

        // Otherwise fetch details from API
        const data = await fetchPokemonByNameOrId(pokemon.name || pokemon.url.split('/').slice(-2, -1)[0]);
        setDetails(data);
      } catch (err) {
        setError(err.message || 'Failed to load Pokemon details');
        console.error('Error fetching Pokemon details:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [pokemon]);

  const handleAddToTeam = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!details) return;
    
    try {
      // Format the pokemon data for our team
      const pokemonForTeam = {
        id: details.id,
        name: details.name,
        image: details.sprites.front_default,
        types: details.types.map(type => type.type.name),
        stats: details.stats.reduce((acc, stat) => {
          acc[stat.stat.name] = stat.base_stat;
          return acc;
        }, {})
      };
      
      await addPokemonToTeam(pokemonForTeam);
    } catch (err) {
      console.error('Error adding to team:', err);
      // Error will be handled by context
    }
  };

  const isInTeam = details && team.some(p => p.id === details.id);
  
  if (loading) {
    return (
      <div className="border rounded-lg p-4 shadow-md animate-pulse bg-gray-100 h-64">
        <div className="h-32 w-32 mx-auto bg-gray-300 rounded-full mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto"></div>
      </div>
    );
  }
  
  if (error || !details) {
    return (
      <div className="border rounded-lg p-4 shadow-md bg-red-100 text-red-700">
        <p>Error loading Pokemon</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  // Get the primary type for card background
  const primaryType = details.types[0]?.type.name || 'normal';
  const cardBgColor = typeColors[primaryType] || 'bg-gray-100';

  return (
    <Link 
      to={`/pokemon/${details.id}`}
      className={`pokemon-card-transition border rounded-lg p-4 shadow-md ${cardBgColor} hover:shadow-lg relative`}
    >
      <div className="text-right absolute top-2 right-2">
        <span className="text-xs font-semibold bg-white bg-opacity-70 rounded-full px-2 py-1">
          #{details.id}
        </span>
      </div>
      
      <div className="flex justify-center">
        <img 
          src={details.sprites.front_default} 
          alt={details.name} 
          className="h-32 w-32 object-contain"
        />
      </div>
      
      <h3 className="text-center font-bold text-lg capitalize mt-2">
        {details.name}
      </h3>
      
      <div className="flex justify-center gap-2 mt-2">
        {details.types.map((type) => (
          <span 
            key={type.type.name}
            className="px-2 py-1 text-xs rounded-full bg-white bg-opacity-70 capitalize"
          >
            {type.type.name}
          </span>
        ))}
      </div>
      
      {showAddButton && (
        <div className="mt-4 text-center">
          <button
            onClick={handleAddToTeam}
            disabled={isInTeam || team.length >= 6}
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              isInTeam 
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
                : team.length >= 6
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-pokemon-red text-white hover:bg-red-700'
            }`}
          >
            {isInTeam ? 'In Team' : team.length >= 6 ? 'Team Full' : 'Add to Team'}
          </button>
        </div>
      )}
      
      {teamError && (
        <p className="text-red-600 text-xs mt-2 text-center">{teamError}</p>
      )}
    </Link>
  );
};

export default PokemonCard;
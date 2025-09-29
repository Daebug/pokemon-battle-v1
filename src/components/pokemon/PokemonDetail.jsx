import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPokemonByNameOrId, fetchPokemonSpecies } from '../../api/pokeApi';
import { useTeam } from '../../context/TeamContext';

// Type colors mapping for styling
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

const StatBar = ({ value, name, color }) => {
  // Calculate percentage for the stat bar (max stat value is typically 255)
  const percentage = Math.min((value / 255) * 100, 100);
  
  return (
    <div className="mb-2">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-semibold capitalize">{name}</span>
        <span className="text-sm font-semibold">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full ${color}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { team, addPokemonToTeam, removePokemonFromTeam } = useTeam();

  useEffect(() => {
    const loadPokemonDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch basic pokemon data
        const pokemonData = await fetchPokemonByNameOrId(id);
        setPokemon(pokemonData);
        
        // Fetch species data for additional information
        const speciesData = await fetchPokemonSpecies(pokemonData.id);
        setSpecies(speciesData);
      } catch (err) {
        setError(err.message || 'Failed to load Pokemon details');
        console.error('Error loading Pokemon details:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPokemonDetails();
  }, [id]);

  const handleAddToTeam = async () => {
    try {
      if (!pokemon) return;
      
      // Format the pokemon data for our team
      const pokemonForTeam = {
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.sprites.front_default,
        types: pokemon.types.map(type => type.type.name),
        stats: pokemon.stats.reduce((acc, stat) => {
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

  const handleRemoveFromTeam = async () => {
    try {
      // Find the team entry for this pokemon
      const teamEntry = team.find(p => p.id === pokemon.id);
      if (teamEntry) {
        await removePokemonFromTeam(teamEntry.id);
      }
    } catch (err) {
      console.error('Error removing from team:', err);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse p-6 max-w-4xl mx-auto">
        <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <div className="h-64 w-64 mx-auto bg-gray-300 rounded-lg mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
            <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto"></div>
          </div>
          <div className="md:w-2/3">
            <div className="h-6 bg-gray-300 rounded w-full mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-full mb-4"></div>
            <div className="h-40 bg-gray-300 rounded w-full mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
          <p>Error loading Pokemon details: {error}</p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-pokemon-blue text-white rounded hover:bg-blue-700"
        >
          Go Back to Home
        </button>
      </div>
    );
  }

  // Get the primary type for styling
  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const bgColor = typeColors[primaryType] || 'bg-gray-100';
  
  // Check if this pokemon is already in team
  const isInTeam = team.some(p => p.id === pokemon.id);

  // Get English flavor text if available
  const flavorText = species?.flavor_text_entries
    ?.find(entry => entry.language.name === 'en')?.flavor_text || 'No description available.';

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
        <span className="text-lg font-semibold bg-gray-200 rounded-full px-3 py-1">
          #{pokemon.id}
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left column - Image and basic info */}
        <div className="md:w-1/3">
          <div className={`rounded-lg p-6 text-center ${bgColor}`}>
            <img 
              src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} 
              alt={pokemon.name}
              className="mx-auto h-64 w-64 object-contain"
            />
            
            <div className="mt-4 flex justify-center gap-2">
              {pokemon.types.map(type => (
                <span 
                  key={type.type.name}
                  className="px-3 py-1 rounded-full bg-white bg-opacity-70 capitalize"
                >
                  {type.type.name}
                </span>
              ))}
            </div>
            
            <div className="mt-6">
              {isInTeam ? (
                <button
                  onClick={handleRemoveFromTeam}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Remove from Team
                </button>
              ) : (
                <button
                  onClick={handleAddToTeam}
                  disabled={team.length >= 6}
                  className={`px-4 py-2 rounded ${
                    team.length >= 6 
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
                      : 'bg-pokemon-red text-white hover:bg-red-700'
                  }`}
                >
                  {team.length >= 6 ? 'Team Full' : 'Add to Team'}
                </button>
              )}
            </div>
          </div>
          
          <div className="mt-6 bg-white rounded-lg p-4 shadow">
            <h3 className="font-bold text-lg mb-2">Basic Info</h3>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-sm text-gray-600">Height</p>
                <p>{(pokemon.height / 10).toFixed(1)} m</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Weight</p>
                <p>{(pokemon.weight / 10).toFixed(1)} kg</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Abilities</p>
                <p className="capitalize">
                  {pokemon.abilities.map(a => a.ability.name).join(', ')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Base Experience</p>
                <p>{pokemon.base_experience || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right column - Stats and description */}
        <div className="md:w-2/3">
          <div className="bg-white rounded-lg p-6 shadow mb-6">
            <h3 className="font-bold text-lg mb-4">About</h3>
            <p className="mb-4">{flavorText}</p>
            
            {species && (
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-gray-600">Habitat</p>
                  <p className="capitalize">{species.habitat?.name || 'Unknown'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Growth Rate</p>
                  <p className="capitalize">{species.growth_rate?.name || 'Unknown'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Shape</p>
                  <p className="capitalize">{species.shape?.name || 'Unknown'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Capture Rate</p>
                  <p>{species.capture_rate || 'Unknown'}</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-bold text-lg mb-4">Base Stats</h3>
            {pokemon.stats.map(stat => (
              <StatBar 
                key={stat.stat.name}
                name={stat.stat.name.replace('-', ' ')}
                value={stat.base_stat}
                color={bgColor}
              />
            ))}
            
            <div className="mt-4 text-sm text-gray-600">
              <p>Total: {pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0)}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8">
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default PokemonDetail;
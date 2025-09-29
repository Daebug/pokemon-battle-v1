import { Link } from 'react-router-dom';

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

const TeamPokemon = ({ pokemon, onRemove }) => {
  // Get primary type for styling
  const primaryType = pokemon.types?.[0] || 'normal';
  const bgColor = typeColors[primaryType] || 'bg-gray-100';
  
  return (
    <div className={`rounded-lg shadow-md p-4 ${bgColor} transition-transform hover:shadow-lg`}>
      <div className="flex items-center">
        <img 
          src={pokemon.image} 
          alt={pokemon.name}
          className="w-16 h-16 object-contain"
        />
        
        <div className="ml-4 flex-grow">
          <Link to={`/pokemon/${pokemon.id}`} className="font-bold text-lg capitalize hover:underline">
            {pokemon.name}
          </Link>
          
          <div className="flex gap-2 mt-1">
            {pokemon.types.map((type) => (
              <span 
                key={type}
                className="px-2 py-1 text-xs rounded-full bg-white bg-opacity-60 capitalize"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-3 text-sm grid grid-cols-3 gap-2">
        <div>
          <span className="font-semibold">HP:</span> {pokemon.stats.hp}
        </div>
        <div>
          <span className="font-semibold">Atk:</span> {pokemon.stats.attack}
        </div>
        <div>
          <span className="font-semibold">Spd:</span> {pokemon.stats.speed}
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <button
          onClick={onRemove}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default TeamPokemon;
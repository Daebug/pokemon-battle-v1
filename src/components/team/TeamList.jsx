import { useTeam } from '../../context/TeamContext';
import TeamPokemon from './TeamPokemon';
import { Link } from 'react-router-dom';

const TeamList = () => {
  const { team, loading, error, removePokemonFromTeam } = useTeam();

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="border rounded-lg p-4 shadow-md bg-gray-100 h-40">
              <div className="flex">
                <div className="h-20 w-20 bg-gray-300 rounded-full"></div>
                <div className="ml-4 flex-1">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
              <div className="mt-4 h-6 bg-gray-300 rounded w-1/3 mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-100 text-red-700 rounded-lg">
        <p>Error loading team: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Pokemon Team</h2>
      
      {team.length === 0 ? (
        <div className="text-center p-8 bg-gray-100 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Your team is empty!</h3>
          <p className="mb-6">Go catch some Pokemon to add to your team.</p>
          <Link 
            to="/" 
            className="px-4 py-2 bg-pokemon-red text-white rounded hover:bg-red-700"
          >
            Browse Pokemon
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center">
            <div className="bg-gray-200 rounded-full px-3 py-1 text-gray-700">
              {team.length}/6 Pokemon
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {team.map((pokemon) => (
              <TeamPokemon 
                key={pokemon.id} 
                pokemon={pokemon} 
                onRemove={() => removePokemonFromTeam(pokemon.id)} 
              />
            ))}
            
            {/* Empty slots */}
            {team.length < 6 && Array.from({ length: 6 - team.length }).map((_, index) => (
              <div 
                key={`empty-${index}`} 
                className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center h-40 bg-gray-50"
              >
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-2">+</div>
                  <p>Empty Slot</p>
                </div>
              </div>
            ))}
          </div>
          
          {team.length >= 2 && (
            <div className="mt-8 text-center">
              <Link 
                to="/battle" 
                className="px-6 py-3 bg-pokemon-blue text-white rounded-lg text-lg font-semibold hover:bg-blue-700"
              >
                Go to Battle Arena
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TeamList;
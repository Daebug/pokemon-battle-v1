import { useState, useEffect } from 'react';
import { fetchBattles } from '../../api/jsonServer';
import { Link } from 'react-router-dom';

const BattleHistory = () => {
  const [battles, setBattles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadBattles = async () => {
      try {
        setLoading(true);
        setError(null);
        const battleData = await fetchBattles();
        // Sort battles by date (newest first)
        const sortedBattles = battleData.sort((a, b) => 
          new Date(b.date) - new Date(a.date)
        );
        setBattles(sortedBattles);
      } catch (err) {
        setError(err.message || 'Failed to load battle history');
        console.error('Error loading battle history:', err);
      } finally {
        setLoading(false);
      }
    };

    loadBattles();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-gray-100 rounded-lg p-4 mb-4 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="h-6 bg-gray-300 rounded w-1/4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/6"></div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="h-12 w-12 bg-gray-300 rounded-full"></div>
                <div className="h-4 bg-gray-300 rounded w-20 ml-2"></div>
              </div>
              <div className="h-6 bg-gray-300 rounded w-8"></div>
              <div className="flex items-center">
                <div className="h-4 bg-gray-300 rounded w-20 mr-2"></div>
                <div className="h-12 w-12 bg-gray-300 rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-100 text-red-700 rounded-lg">
        <p>Error loading battle history: {error}</p>
      </div>
    );
  }

  if (battles.length === 0) {
    return (
      <div className="text-center p-8 bg-gray-100 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">No battles yet!</h3>
        <p className="mb-6">Get your Pokemon team ready and start battling.</p>
        <Link 
          to="/battle" 
          className="px-4 py-2 bg-pokemon-red text-white rounded hover:bg-red-700"
        >
          Go to Battle Arena
        </Link>
      </div>
    );
  }

  // Format a date in a readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Battle History</h2>
      
      <div className="space-y-4">
        {battles.map((battle) => {
          const isWinnerPokemon1 = battle.winner === battle.pokemon1.id;
          
          return (
            <div 
              key={battle.id} 
              className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Battle #{battle.id}</h3>
                <span className="text-sm text-gray-600">{formatDate(battle.date)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <div className={`flex items-center ${isWinnerPokemon1 ? 'text-green-600 font-bold' : ''}`}>
                  <img 
                    src={battle.pokemon1.image} 
                    alt={battle.pokemon1.name}
                    className="w-12 h-12 object-contain"
                  />
                  <Link 
                    to={`/pokemon/${battle.pokemon1.id}`}
                    className="ml-2 capitalize hover:underline"
                  >
                    {battle.pokemon1.name}
                  </Link>
                  {isWinnerPokemon1 && (
                    <span className="ml-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      Winner
                    </span>
                  )}
                </div>
                
                <div className="font-bold text-xl">
                  {battle.result.split('-')[0]}-{battle.result.split('-')[1]}
                </div>
                
                <div className={`flex items-center ${!isWinnerPokemon1 ? 'text-green-600 font-bold' : ''}`}>
                  {!isWinnerPokemon1 && (
                    <span className="mr-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      Winner
                    </span>
                  )}
                  <Link 
                    to={`/pokemon/${battle.pokemon2.id}`}
                    className="mr-2 capitalize hover:underline"
                  >
                    {battle.pokemon2.name}
                  </Link>
                  <img 
                    src={battle.pokemon2.image} 
                    alt={battle.pokemon2.name}
                    className="w-12 h-12 object-contain"
                  />
                </div>
              </div>
              
              {battle.rounds && (
                <div className="mt-4 pt-4 border-t text-sm text-gray-600">
                  <p>Rounds:</p>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {battle.rounds.map((round, index) => (
                      <div key={index}>
                        <span className="capitalize">{round.stat}:</span>{' '}
                        <span className="font-medium capitalize">
                          {round.winner === battle.pokemon1.id 
                            ? battle.pokemon1.name 
                            : battle.pokemon2.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BattleHistory;
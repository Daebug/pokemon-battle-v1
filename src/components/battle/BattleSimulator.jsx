import { useState, useEffect } from 'react';
import { useTeam } from '../../context/TeamContext';
import { saveBattle } from '../../api/jsonServer';

// Type colors for styling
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

const BattleSimulator = () => {
  const { team } = useTeam();
  const [selectedPokemon1, setSelectedPokemon1] = useState(null);
  const [selectedPokemon2, setSelectedPokemon2] = useState(null);
  const [battleResult, setBattleResult] = useState(null);
  const [battleLogs, setBattleLogs] = useState([]);
  const [isBattling, setIsBattling] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [error, setError] = useState(null);

  // Reset selected Pokemon 2 if Pokemon 1 is changed
  useEffect(() => {
    if (selectedPokemon1 && selectedPokemon2 && selectedPokemon1.id === selectedPokemon2.id) {
      setSelectedPokemon2(null);
    }
  }, [selectedPokemon1]);

  const conductBattle = () => {
    if (!selectedPokemon1 || !selectedPokemon2) {
      setError('Please select two Pokemon to battle');
      return;
    }

    setError(null);
    setIsBattling(true);
    setBattleLogs([]);

    // Simulate the battle
    setTimeout(() => {
      const logs = [];
      logs.push(`Battle started between ${selectedPokemon1.name} and ${selectedPokemon2.name}!`);

      // Compare HP (Round 1)
      const hpWinner = selectedPokemon1.stats.hp > selectedPokemon2.stats.hp 
        ? selectedPokemon1 
        : selectedPokemon2;
      logs.push(`HP comparison: ${selectedPokemon1.name} (${selectedPokemon1.stats.hp}) vs ${selectedPokemon2.name} (${selectedPokemon2.stats.hp})`);
      logs.push(`${hpWinner.name} wins the HP round!`);
      
      // Compare Attack (Round 2)
      const attackWinner = selectedPokemon1.stats.attack > selectedPokemon2.stats.attack 
        ? selectedPokemon1 
        : selectedPokemon2;
      logs.push(`Attack comparison: ${selectedPokemon1.name} (${selectedPokemon1.stats.attack}) vs ${selectedPokemon2.name} (${selectedPokemon2.stats.attack})`);
      logs.push(`${attackWinner.name} wins the Attack round!`);
      
      // Compare Speed (Round 3)
      const speedWinner = selectedPokemon1.stats.speed > selectedPokemon2.stats.speed 
        ? selectedPokemon1 
        : selectedPokemon2;
      logs.push(`Speed comparison: ${selectedPokemon1.name} (${selectedPokemon1.stats.speed}) vs ${selectedPokemon2.name} (${selectedPokemon2.stats.speed})`);
      logs.push(`${speedWinner.name} wins the Speed round!`);
      
      // Determine overall winner
      const pokemon1Wins = [
        selectedPokemon1.stats.hp > selectedPokemon2.stats.hp,
        selectedPokemon1.stats.attack > selectedPokemon2.stats.attack,
        selectedPokemon1.stats.speed > selectedPokemon2.stats.speed
      ].filter(Boolean).length;
      
      const pokemon2Wins = [
        selectedPokemon2.stats.hp > selectedPokemon1.stats.hp,
        selectedPokemon2.stats.attack > selectedPokemon1.stats.attack,
        selectedPokemon2.stats.speed > selectedPokemon1.stats.speed
      ].filter(Boolean).length;
      
      const winner = pokemon1Wins > pokemon2Wins ? selectedPokemon1 : selectedPokemon2;
      
      logs.push(`${winner.name} wins the battle!`);
      
      setBattleLogs(logs);
      setBattleResult({
        winner: winner,
        pokemon1: selectedPokemon1,
        pokemon2: selectedPokemon2,
        pokemon1Wins: pokemon1Wins,
        pokemon2Wins: pokemon2Wins,
        rounds: [
          { stat: 'hp', winner: hpWinner.id },
          { stat: 'attack', winner: attackWinner.id },
          { stat: 'speed', winner: speedWinner.id }
        ]
      });
      
      setIsBattling(false);
    }, 2000); // Simulate a 2-second battle
  };

  const handleSaveBattle = async () => {
    if (!battleResult) return;
    
    try {
      setSavingResult(true);
      
      await saveBattle({
        pokemon1: {
          id: selectedPokemon1.id,
          name: selectedPokemon1.name,
          image: selectedPokemon1.image
        },
        pokemon2: {
          id: selectedPokemon2.id,
          name: selectedPokemon2.name,
          image: selectedPokemon2.image
        },
        winner: battleResult.winner.id,
        result: `${battleResult.pokemon1Wins}-${battleResult.pokemon2Wins}`,
        rounds: battleResult.rounds
      });
      
      setSavingResult(false);
      
      // Reset the battle after saving
      setBattleResult(null);
      setBattleLogs([]);
      setSelectedPokemon1(null);
      setSelectedPokemon2(null);
    } catch (err) {
      setError(err.message || 'Failed to save battle result');
      setSavingResult(false);
    }
  };

  const resetBattle = () => {
    setBattleResult(null);
    setBattleLogs([]);
    setSelectedPokemon1(null);
    setSelectedPokemon2(null);
    setError(null);
  };

  // Filter available Pokemon for the second selection
  const availablePokemon2 = team.filter(pokemon => 
    !selectedPokemon1 || pokemon.id !== selectedPokemon1.id
  );

  if (team.length < 2) {
    return (
      <div className="text-center p-8 bg-gray-100 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Not enough Pokemon!</h3>
        <p className="mb-6">You need at least 2 Pokemon in your team to battle.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Battle Arena</h2>
      
      {error && (
        <div className="p-4 mb-6 bg-red-100 text-red-700 rounded-lg">
          <p>{error}</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Pokemon 1 Selection */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Select First Pokemon</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {team.map(pokemon => {
              const isSelected = selectedPokemon1?.id === pokemon.id;
              const primaryType = pokemon.types[0] || 'normal';
              const bgColor = typeColors[primaryType] || 'bg-gray-100';
              
              return (
                <div 
                  key={pokemon.id}
                  onClick={() => !battleResult && setSelectedPokemon1(pokemon)}
                  className={`${bgColor} rounded-lg p-3 cursor-pointer transition-transform ${
                    isSelected ? 'ring-4 ring-blue-500 transform scale-105' : 'hover:shadow-md'
                  } ${battleResult ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <div className="flex flex-col items-center">
                    <img 
                      src={pokemon.image} 
                      alt={pokemon.name}
                      className="w-16 h-16 object-contain"
                    />
                    <p className="mt-2 font-semibold capitalize text-center">{pokemon.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Pokemon 2 Selection */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Select Second Pokemon</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {availablePokemon2.map(pokemon => {
              const isSelected = selectedPokemon2?.id === pokemon.id;
              const primaryType = pokemon.types[0] || 'normal';
              const bgColor = typeColors[primaryType] || 'bg-gray-100';
              
              return (
                <div 
                  key={pokemon.id}
                  onClick={() => !battleResult && setSelectedPokemon2(pokemon)}
                  className={`${bgColor} rounded-lg p-3 cursor-pointer transition-transform ${
                    isSelected ? 'ring-4 ring-blue-500 transform scale-105' : 'hover:shadow-md'
                  } ${battleResult ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <div className="flex flex-col items-center">
                    <img 
                      src={pokemon.image} 
                      alt={pokemon.name}
                      className="w-16 h-16 object-contain"
                    />
                    <p className="mt-2 font-semibold capitalize text-center">{pokemon.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Battle Actions */}
      <div className="flex justify-center mb-8">
        {!battleResult ? (
          <button
            onClick={conductBattle}
            disabled={!selectedPokemon1 || !selectedPokemon2 || isBattling}
            className={`px-6 py-3 rounded-lg text-white font-bold ${
              !selectedPokemon1 || !selectedPokemon2
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-pokemon-red hover:bg-red-700'
            }`}
          >
            {isBattling ? 'Battling...' : 'Start Battle!'}
          </button>
        ) : (
          <div className="flex gap-4">
            <button
              onClick={handleSaveBattle}
              disabled={savingResult}
              className="px-4 py-2 bg-pokemon-blue text-white rounded hover:bg-blue-700"
            >
              {savingResult ? 'Saving...' : 'Save Result'}
            </button>
            <button
              onClick={resetBattle}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
            >
              New Battle
            </button>
          </div>
        )}
      </div>
      
      {/* Battle Results */}
      {isBattling && (
        <div className="text-center p-8 animate-pulse">
          <h3 className="text-xl font-semibold mb-4">Battle in progress...</h3>
          <div className="flex justify-center items-center space-x-8">
            <div className="text-center">
              <img src={selectedPokemon1.image} alt={selectedPokemon1.name} className="w-24 h-24 mx-auto" />
              <p className="font-semibold capitalize mt-2">{selectedPokemon1.name}</p>
            </div>
            <div className="text-3xl font-bold">VS</div>
            <div className="text-center">
              <img src={selectedPokemon2.image} alt={selectedPokemon2.name} className="w-24 h-24 mx-auto" />
              <p className="font-semibold capitalize mt-2">{selectedPokemon2.name}</p>
            </div>
          </div>
        </div>
      )}
      
      {battleResult && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-center">Battle Results</h3>
          
          <div className="flex justify-center items-center space-x-8 mb-6">
            <div className="text-center">
              <img src={selectedPokemon1.image} alt={selectedPokemon1.name} className="w-24 h-24 mx-auto" />
              <p className="font-semibold capitalize mt-2">{selectedPokemon1.name}</p>
              <p className="text-lg">{battleResult.pokemon1Wins} wins</p>
            </div>
            <div className="text-3xl font-bold">VS</div>
            <div className="text-center">
              <img src={selectedPokemon2.image} alt={selectedPokemon2.name} className="w-24 h-24 mx-auto" />
              <p className="font-semibold capitalize mt-2">{selectedPokemon2.name}</p>
              <p className="text-lg">{battleResult.pokemon2Wins} wins</p>
            </div>
          </div>
          
          <div className="text-center mb-6">
            <div className="inline-block bg-yellow-100 px-4 py-2 rounded-full">
              <span className="font-bold capitalize">{battleResult.winner.name}</span> wins the battle!
            </div>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg max-h-60 overflow-y-auto">
            <h4 className="font-semibold mb-2">Battle Log:</h4>
            <ul className="space-y-2">
              {battleLogs.map((log, index) => (
                <li key={index} className="text-sm">
                  {log}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default BattleSimulator;
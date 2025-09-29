import { createContext, useState, useEffect, useContext } from 'react';
import { fetchTeam, addToTeam, removeFromTeam } from '../api/jsonServer';

const TeamContext = createContext();

export const TeamProvider = ({ children }) => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadTeam = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchTeam();
        setTeam(data);
      } catch (err) {
        setError(err.message || 'Failed to load team');
        console.error('Team loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadTeam();
  }, []);

  const addPokemonToTeam = async (pokemon) => {
    try {
      if (team.length >= 6) {
        throw new Error('Team is already full (maximum 6 Pokemon)');
      }
      
      // Check if Pokemon is already in team
      const isInTeam = team.some(p => p.id === pokemon.id);
      if (isInTeam) {
        throw new Error('This Pokemon is already in your team');
      }

      const addedPokemon = await addToTeam(pokemon);
      setTeam([...team, addedPokemon]);
      return addedPokemon;
    } catch (err) {
      setError(err.message || 'Failed to add Pokemon to team');
      throw err;
    }
  };

  const removePokemonFromTeam = async (id) => {
    try {
      await removeFromTeam(id);
      setTeam(team.filter(pokemon => pokemon.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to remove Pokemon from team');
      throw err;
    }
  };

  return (
    <TeamContext.Provider
      value={{
        team,
        loading,
        error,
        addPokemonToTeam,
        removePokemonFromTeam
      }}
    >
      {children}
    </TeamContext.Provider>
  );
};

export const useTeam = () => useContext(TeamContext);
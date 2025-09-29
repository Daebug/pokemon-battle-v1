import axios from 'axios';

const API_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemons = async (limit = 20, offset = 0) => {
  try {
    const response = await axios.get(`${API_URL}/pokemon`, {
      params: { limit, offset }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching Pokemon list:', error);
    throw error;
  }
};

export const fetchPokemonByNameOrId = async (nameOrId) => {
  try {
    const response = await axios.get(`${API_URL}/pokemon/${nameOrId.toString().toLowerCase()}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching Pokemon ${nameOrId}:`, error);
    throw error;
  }
};

export const searchPokemons = async (query) => {
  try {
    // First fetch a larger list to search through
    const response = await axios.get(`${API_URL}/pokemon`, {
      params: { limit: 1000 }
    });
    
    // Filter results based on the search query
    const filtered = response.data.results.filter(pokemon => 
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    );
    
    return filtered;
  } catch (error) {
    console.error('Error searching Pokemons:', error);
    throw error;
  }
};

export const fetchPokemonSpecies = async (nameOrId) => {
  try {
    const response = await axios.get(`${API_URL}/pokemon-species/${nameOrId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching Pokemon species ${nameOrId}:`, error);
    throw error;
  }
};
import axios from 'axios';

const API_URL = 'http://localhost:3001';

// Team related functions
export const fetchTeam = async () => {
  try {
    const response = await axios.get(`${API_URL}/team`);
    return response.data;
  } catch (error) {
    console.error('Error fetching team:', error);
    throw error;
  }
};

export const addToTeam = async (pokemon) => {
  try {
    // First check current team size
    const team = await fetchTeam();
    if (team.length >= 6) {
      throw new Error('Team is already full (maximum 6 Pokemon)');
    }
    
    const response = await axios.post(`${API_URL}/team`, pokemon);
    return response.data;
  } catch (error) {
    console.error('Error adding Pokemon to team:', error);
    throw error;
  }
};

export const removeFromTeam = async (id) => {
  try {
    await axios.delete(`${API_URL}/team/${id}`);
    return true;
  } catch (error) {
    console.error(`Error removing Pokemon from team:`, error);
    throw error;
  }
};

// Favorites related functions
export const fetchFavorites = async () => {
  try {
    const response = await axios.get(`${API_URL}/favorites`);
    return response.data;
  } catch (error) {
    console.error('Error fetching favorites:', error);
    throw error;
  }
};

export const addToFavorites = async (pokemon) => {
  try {
    const response = await axios.post(`${API_URL}/favorites`, pokemon);
    return response.data;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    throw error;
  }
};

export const removeFromFavorites = async (id) => {
  try {
    await axios.delete(`${API_URL}/favorites/${id}`);
    return true;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    throw error;
  }
};

// Battle related functions
export const fetchBattles = async () => {
  try {
    const response = await axios.get(`${API_URL}/battles`);
    return response.data;
  } catch (error) {
    console.error('Error fetching battle history:', error);
    throw error;
  }
};

export const saveBattle = async (battleData) => {
  try {
    const response = await axios.post(`${API_URL}/battles`, {
      ...battleData,
      date: new Date().toISOString()
    });
    return response.data;
  } catch (error) {
    console.error('Error saving battle:', error);
    throw error;
  }
};
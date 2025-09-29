import Layout from '../components/layout/Layout';
import PokemonList from '../components/pokemon/PokemonList';
import { useTeam } from '../context/TeamContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { team } = useTeam();
  
  return (
    <Layout>
      <div className="mb-8">
        <div className="bg-pokemon-yellow rounded-lg p-6 shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-2/3 mb-6 md:mb-0">
              <h1 className="text-3xl font-bold mb-4">Welcome to PokéApp!</h1>
              <p className="text-lg mb-4">
                Browse Pokémon, build your team, and battle!
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/team" 
                  className="px-4 py-2 bg-pokemon-red text-white rounded hover:bg-red-700"
                >
                  My Team ({team.length}/6)
                </Link>
                {team.length >= 2 && (
                  <Link 
                    to="/battle" 
                    className="px-4 py-2 bg-pokemon-blue text-white rounded hover:bg-blue-700"
                  >
                    Battle Arena
                  </Link>
                )}
              </div>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <img 
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" 
                alt="Pikachu" 
                className="h-40 w-40 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      
      <PokemonList />
    </Layout>
  );
};

export default Home;
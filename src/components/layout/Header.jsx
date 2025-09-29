import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-pokemon-red text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold flex items-center">
              <span className="mr-2">🔴</span>
              <span>PokéApp</span>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
            >
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path fillRule="evenodd" clipRule="evenodd" d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z" />
                ) : (
                  <path fillRule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z" />
                )}
              </svg>
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:w-auto">
            <form onSubmit={handleSearch} className="flex mr-4">
              <input
                type="text"
                placeholder="Search Pokémon..."
                className="p-2 rounded-l text-black w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit" 
                className="bg-pokemon-yellow text-black px-4 py-2 rounded-r hover:bg-yellow-400 transition"
              >
                Search
              </button>
            </form>
            
            <nav className="flex items-center">
              <Link to="/" className="px-3 py-1 hover:underline">Home</Link>
              <Link to="/team" className="px-3 py-1 hover:underline">My Team</Link>
              <Link to="/battle" className="px-3 py-1 hover:underline">Battle</Link>
              <Link to="/history" className="px-3 py-1 hover:underline">History</Link>
            </nav>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-3">
            <form onSubmit={handleSearch} className="flex mb-4">
              <input
                type="text"
                placeholder="Search Pokémon..."
                className="p-2 rounded-l text-black w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit" 
                className="bg-pokemon-yellow text-black px-4 py-2 rounded-r hover:bg-yellow-400 transition"
              >
                Search
              </button>
            </form>
            
            <nav className="flex flex-col">
              <Link 
                to="/" 
                className="px-3 py-2 hover:bg-red-700 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/team" 
                className="px-3 py-2 hover:bg-red-700 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                My Team
              </Link>
              <Link 
                to="/battle" 
                className="px-3 py-2 hover:bg-red-700 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                Battle
              </Link>
              <Link 
                to="/history" 
                className="px-3 py-2 hover:bg-red-700 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                History
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
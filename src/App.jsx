import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TeamProvider } from './context/TeamContext';

// Pages
import Home from './pages/Home';
import PokemonDetailPage from './pages/PokemonDetailPage';
import TeamBuilder from './pages/TeamBuilder';
import BattleArena from './pages/BattleArena';
import BattleHistoryPage from './pages/BattleHistoryPage';
import SearchResults from './pages/SearchResults';

function App() {
  return (
    <Router>
      <TeamProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
          <Route path="/team" element={<TeamBuilder />} />
          <Route path="/battle" element={<BattleArena />} />
          <Route path="/history" element={<BattleHistoryPage />} />
          <Route path="/search" element={<SearchResults />} />
        </Routes>
      </TeamProvider>
    </Router>
  );
}

export default App;
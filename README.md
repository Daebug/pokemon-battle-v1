# Pokemon App

A React-based Pokemon application that allows users to browse, search, and build teams of Pokemon, as well as simulate battles.

## Features

- **Browse Pokemon**: View a list of Pokemon with pagination
- **Search**: Search for Pokemon by name
- **Pokemon Details**: View detailed information about each Pokemon including stats, types, and sprites
- **Team Builder**: Build and manage a team of up to 6 Pokemon
- **Battle Simulator**: Simulate battles between Pokemon
- **Battle History**: Track and view past battle results
- **Favorites**: Save favorite Pokemon for quick access

## Tech Stack

- **Frontend**: React 19.0.0
- **Routing**: React Router DOM 7.5.1
- **Styling**: TailwindCSS 4.1.4
- **HTTP Client**: Axios 1.8.4
- **Build Tool**: Vite 6.3.1
- **Data Storage**: JSON Server (local mock backend)
- **API**: PokeAPI (https://pokeapi.co)

## Project Structure

```
src/
├── api/
│   ├── pokeApi.js          # PokeAPI integration
│   └── jsonServer.js       # JSON Server API calls
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── pokemon/
│   │   ├── PokemonCard.jsx
│   │   ├── PokemonList.jsx
│   │   ├── PokemonDetail.jsx
│   │   └── PokemonSearch.jsx
│   ├── team/
│   │   ├── TeamList.jsx
│   │   └── TeamPokemon.jsx
│   └── battle/
│       ├── BattleSimulator.jsx
│       └── BattleHistory.jsx
├── context/
│   └── TeamContext.jsx     # Global team state management
├── pages/
│   ├── Home.jsx
│   ├── PokemonDetailPage.jsx
│   ├── TeamBuilder.jsx
│   ├── BattleArena.jsx
│   ├── BattleHistoryPage.jsx
│   └── SearchResults.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

```bash
npm install
```

## Running the Application

The application requires both the JSON Server (mock backend) and Vite dev server to run:

```bash
# Start both servers concurrently
npm start

# Or start them separately:
npm run server  # Starts JSON Server on port 3001
npm run dev     # Starts Vite dev server
```

## Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run server` - Start JSON Server on port 3001
- `npm start` - Start both JSON Server and Vite dev server concurrently

## API Integration

### PokeAPI
The app uses the public PokeAPI for Pokemon data:
- Fetch Pokemon lists with pagination
- Get detailed Pokemon information by name or ID
- Access Pokemon species data
- Search Pokemon by name

### JSON Server
Local JSON Server (`db.json`) stores:
- User's Pokemon team (max 6)
- Favorite Pokemon
- Battle history

## Routes

- `/` - Home page with Pokemon list
- `/pokemon/:id` - Pokemon detail page
- `/team` - Team builder page
- `/battle` - Battle arena
- `/history` - Battle history
- `/search` - Search results page

## Development

Built with:
- ES6+ JavaScript
- React Hooks (useState, useEffect, useContext)
- Context API for state management
- Axios for HTTP requests
- TailwindCSS for styling
- ESLint for code quality
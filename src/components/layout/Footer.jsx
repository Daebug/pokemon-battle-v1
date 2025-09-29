const Footer = () => {
    return (
      <footer className="bg-pokemon-blue text-white py-6 mt-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold">PokéApp</h3>
              <p className="text-sm">Your personal Pokédex and battle simulator</p>
            </div>
            <div className="text-sm">
              <p>Data provided by <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer" className="underline">PokéAPI</a></p>
              <p>This app is for educational purposes only</p>
            </div>
          </div>
          <div className="mt-4 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} PokéApp</p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
import { useEffect, useState } from "react";
import { PokemonCards } from "./PokemonCards";
import { FaSpinner, FaSearch } from "react-icons/fa"; 
import "./index.css";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const API = "https://pokeapi.co/api/v2/pokemon?limit=200";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedPokemonData = data.results.map(async (currPokemon) => {
        const res = await fetch(currPokemon.url);
        const data = await res.json();
        return data;
      });

      const detailedResponses = await Promise.all(detailedPokemonData);
      setPokemon(detailedResponses);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const searchData = pokemon.filter((currPokemon) =>
    currPokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loader-container">
        <FaSpinner className="loader" />
        <p>Loading Pokémon...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Error: {error.message}</h1>
      </div>
    );
  }

  return (
    <>
      <section>
        <header>
          <h1>Lets Catch Pokemon</h1>
        </header>

        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FaSearch className="search-icon" />
        </div>
      </section>

      <div>
        <ul className="cards">
          {searchData.map((currPokemon) => (
            <PokemonCards key={currPokemon.id} pokemonData={currPokemon} />
          ))}
        </ul>
      </div>
    </>
  );
};

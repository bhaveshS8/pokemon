import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";

const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [inputValue, setInputValue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const API = "https://pokeapi.co/api/v2/pokemon?limit=124";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedPokemon = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });

      const detailedResponse = await Promise.all(detailedPokemon);
      console.log(detailedResponse);
      setPokemon(detailedResponse);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  if (loading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>{error.message}</h1>
      </div>
    );
  }
  return (
    <section className="container">
      <header>
        <h1>Let's Catch Pokemon</h1>
      </header>
      <div className="pokemon-search">
        <input
          type="text"
          placeholder="Search Pokemon"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      <div>
        <ul className="cards">
          {pokemon.map((curPokemon) => {
            if (inputValue && curPokemon.name.includes(inputValue)) {
              return (
                <PokemonCard key={curPokemon.id} pokemonData={curPokemon} />
              );
            } else if (!inputValue) {
              return (
                <PokemonCard key={curPokemon.id} pokemonData={curPokemon} />
              );
            }
          })}
        </ul>
      </div>
    </section>
  );
};

export default Pokemon;

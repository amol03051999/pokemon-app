import React from "react";
import { usePokemon } from "../hooks/usePokemon";
import { pokemons } from "../data/pokemons";

const PokemonPage = () => {
  const {
    index,
    pokemon,
    next,
    prev,
    selectPokemon,
    isFirst,
    isLast,
  } = usePokemon(pokemons);

  return (
    <div style={{ width: 300, margin: "auto", textAlign: "center" }}>
      
      {/* Dropdown */}
      <select value={index} onChange={(e) => selectPokemon(e.target.value)}>
        {pokemons.map((p, i) => (
          <option key={p.name} value={i}>
            {p.name}
          </option>
        ))}
      </select>

      {/* Card */}
      <div>
        <img src={pokemon.image} alt={pokemon.name} width="120" />
        <h2>{pokemon.name}</h2>
        <p>{pokemon.description}</p>
      </div>

      {/* Buttons */}
      <button onClick={prev} disabled={isFirst}>Prev</button>
      <button onClick={next} disabled={isLast}>Next</button>
    </div>
  );
};

export default PokemonPage;
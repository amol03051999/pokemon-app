import React from "react";
import { usePokemon } from "../hooks/usePokemon";
import { pokemons } from "../data/pokemons";
import "../styles.css";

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
    <div className="container">
      
      {/* Dropdown */}
      <select
        className="dropdown"
        value={index}
        onChange={(e) => selectPokemon(e.target.value)}
      >
        {pokemons.map((p, i) => (
          <option key={p.name} value={i}>
            {p.name}
          </option>
        ))}
      </select>

      {/* Card */}
      <div className="card">
        <div className="image-wrapper">
          <img src={pokemon.image} alt={pokemon.name} className="image" />
        </div>
        <h2 className="title">{pokemon.name}</h2>
        <p className="description">{pokemon.description}</p>
      </div>

      {/* Buttons */}
      <div className="button-container">
        <button className="button" onClick={prev} disabled={isFirst}>
          Previous
        </button>
        <button className="button" onClick={next} disabled={isLast}>
          Next
        </button>
      </div>
    </div>
  );
};

export default PokemonPage;
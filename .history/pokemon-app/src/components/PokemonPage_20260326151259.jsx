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
    <div className="min-h-screen bg-slate-200 flex items-start justify-center pt-16">
      <div className="w-80 text-center">
        
        {/* Dropdown */}
        <select
          className="w-full p-2.5 mb-4 rounded-md bg-slate-100 text-sm outline-none"
          value={index}
          onChange={(e) => selectPokemon(Number(e.target.value))}
        >
          {pokemons.map((p, i) => (
            <option key={p.name} value={i}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Card */}
        <div className="bg-slate-100 rounded-xl h-[400px] p-5 shadow-md">
          <div className="w-[140px] h-[140px] mx-auto mb-4 rounded-full bg-slate-200 flex items-center justify-center">
            <img src={pokemon.image} alt={pokemon.name} className="w-[90px]" />
          </div>

          <h2 className="text-xl font-bold my-2">{pokemon.name}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {pokemon.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-10">
          <button
            onClick={prev}
            disabled={isFirst}
            className="w-[48%] py-2 rounded-md font-bold text-white bg-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <button
            onClick={next}
            disabled={isLast}
            className="w-[48%] py-2 rounded-md font-bold text-white bg-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PokemonPage;
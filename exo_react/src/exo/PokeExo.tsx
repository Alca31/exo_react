import { useState, useEffect } from "react";

interface Pokemon {
  id: number;
  pokedexID: number;
  name: string;
  image: string;
  sprite: string;
  stats: { attack: number };
}

export function pokeExo() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(190);

  useEffect(() => {
    fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/150")
      .then((response) => response.json())
      .then((data: Pokemon[]) => setPokemons(data))
      .catch((error) =>
        console.error("Erreur lors de la récupération des données :", error)
      );
  }, []);

  const filteredPokemon = pokemons.filter(
    (pokemon) =>
      pokemon.stats.attack >= min && pokemon.stats.attack <= max
  );

  return (
    <div>
      <h2>Filtrer les Pokémon par attaque</h2>

      <div>
        <label>
          Attaque min :
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
          />
        </label>

        <label>
          Attaque max :
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
          />
        </label>
      </div>

      <ul>
        {filteredPokemon.map((p) => (
          <li key={p.id}>
            <img src={p.sprite} alt={p.name} style={{ width: 40, height: 40 }} />{" "}
            {p.name} – Attaque : {p.stats.attack}
          </li>
        ))}
      </ul>
    </div>
  );
}

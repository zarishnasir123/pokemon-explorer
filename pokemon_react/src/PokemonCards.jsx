// PokemonCard.jsx
export const PokemonCards = ({ pokemonData }) => {
  return (
    <li className="pokemon-card">
      <figure className="pokemon-figure">
        <img
          src={pokemonData.sprites.other.dream_world.front_default}
          alt={pokemonData.name}
          className="pokemon-image"
        />
      </figure>

      <h1 className="pokemon-name">{pokemonData.name}</h1>

      <div className="pokemoninfo pokemon-highlight">
        <p>
          {pokemonData.types.map((currType) => currType.type.name).join(", ")}
        </p>
      </div>

      <div className="grid-three-cols">
        <p className="pokemon-info">
          <span>Height: {pokemonData.height}</span>
        </p>
        <p className="pokemon-info">
          <span>Weight: {pokemonData.weight}</span>
        </p>
        <p className="pokemon-info">
          <span>Speed: {pokemonData.stats[5].base_stat}</span>
        </p>
      </div>

      <div className="grid-three-cols">
        <p className="pokemon-info">
          <span>Experience</span>
          <span className="value">{pokemonData.base_experience}</span>
        </p>
        <p className="pokemon-info">
          <span>Attack</span>
          <span className="value">{pokemonData.stats[1].base_stat}</span>
        </p>
        <p className="pokemon-info">
          <span>Abilities</span>
          <span className="value">
            {pokemonData.abilities
              .map((abilityInfo) => abilityInfo.ability.name)
              .slice(0, 1)
              .join(", ")}
          </span>
        </p>
      </div>
    </li>
  );
};

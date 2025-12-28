import React from 'react'

const PokemonCard = ({pokemonData}) => {
  const {name,sprites,types,height,weight,stats}=pokemonData;
  return (
    <li className="pokemon-card">
      <figure>
        <img src={sprites.other.dream_world.front_default} alt="" className='pokemon-image' />
      </figure>
      <h1 className='pokemon-name'>{name}</h1>

      <div className='pokemon-info pokemon-highlight'>
        <p>{types.map((curType)=> curType.type.name).join(",")}</p>
      </div>

      <div className='grid-three-cols'>
        <p className="pokemon-info">
            <span>Height: </span> {height}
        </p>
        <p className="pokemon-info">
            <span>Weight: </span> {weight}
        </p>
        <p className="pokemon-info">
            <span>Speed: </span> {stats[5].base_stat}
        </p>
      </div>
    </li>
  )
}

export default PokemonCard

import React from 'react'

function MovieBox({movie}) {
  return (
    <div className='movie-box'>
        <img src={movie.image} alt={movie.name} />
        <h3>{movie.name}</h3>
        <p>{movie.year} &#8226; {movie.runtime} min</p>
        <p>{movie.categories !=null ?  movie.categories.map(item=> item + "  "):null}</p>

    </div>
  )
}

export default MovieBox
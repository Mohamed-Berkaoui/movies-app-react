import React, { useEffect } from "react";
import MovieBox from "./MovieBox";
import useFetchData from "../hooks/useFetchData";

function getUniqueCategories(movies) {
  const allCategories = movies.map((movie) => movie.categories).flat();
  const uniqueCategories = [...new Set(allCategories)];
  const uniqueCategoriesWithoutUndefined = uniqueCategories.filter(
    (category) => category != undefined
  );
  return uniqueCategoriesWithoutUndefined;
}

function MoviesList({ setCategories, search }) {
  const { movies } = useFetchData();
  useEffect(() => {
    setCategories(getUniqueCategories(movies));
  }, [movies]);

  const filteredMoviesWithName = movies.filter((movie) => {
    return movie.name.toLowerCase().includes(search.name.toLowerCase());
  });
  const filteredMovies = filteredMoviesWithName.filter((movie) => {
   return search.category === "all"? true :  movie.categories?.includes(search.category)
  });

  return (
    <div className="movies-list-container">
      {filteredMovies?.map((movie) => (
        <MovieBox key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MoviesList;

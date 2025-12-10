import React, { useEffect, useState } from 'react'

function useFetchData() {
      const [movies,setMovies]=useState([]);

  useEffect(()=>{
    fetch("http://192.168.1.195:3000/movies")
    .then(res=>res.json())
    .then(data=>setMovies(data))
  },[])





  
  return {movies, setMovies};
}

export default useFetchData
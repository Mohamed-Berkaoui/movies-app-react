import { useState } from "react";
import "./App.css";
import MoviesList from "./components/MoviesList";
import Navbar from "./components/Navbar";
import Search from "./components/Search";

function App() {
const [search,setSearch]=useState({
  name:"",
  category:"all"
})

const [categories,setCategories]=useState([])
  return (
    <>
      <Navbar />
      <Search categories={categories}  setSearch={setSearch}/>
      <MoviesList setCategories={setCategories}  search={search}></MoviesList>
    </>
  );
}

export default App;

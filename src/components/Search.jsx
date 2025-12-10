import React from 'react'

function Search({categories,setSearch}) {
    function handleSubmit(e){
        e.preventDefault();
        setSearch({name :e.target.name.value,category: e.target.category.value});
    }
  return (
    <div className='search-movie-container'>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" name='name'  placeholder='Search for a movie...' />
            <select name="category" id="">
                <option value="all" selected>All</option>
                {categories.map((category,index)=>(
                    <option key={index} value={category}>{category}</option>
                ))
                }
            </select>
            <button type='submit'>Search</button>

        </form>
    </div>
  )
}

export default Search
import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import Feed from '../components/Feed'
import LoadingScreen from '../components/LoadingScreen'

function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [offSet, setOffSet] = useState(() => {
    const storedOffSet = sessionStorage.getItem("offset");
    return storedOffSet ? parseInt(storedOffSet, 10) : 0;
  });
  const [loading, setLoading] = useState(true);
  const [totalPokemons, setTotalPokemons] = useState(null);
  const baseLimit = 50;

  function handleNextPage() {
    const newOffSet = Math.min(offSet + baseLimit, (totalPokemons ?? baseLimit) - baseLimit);
    setOffSet(newOffSet);
    sessionStorage.setItem("offset", newOffSet.toString());
  }

  function handlePreviousPage() {
    const newOffSet = offSet <= baseLimit ? 0 : offSet - baseLimit;
    setOffSet(newOffSet);
    sessionStorage.setItem("offset", newOffSet.toString());
  }

  useEffect(() => {
    async function fetchPokemon() {
      // Si ya conocemos el total, ajustamos el límite para la última página
      let limit = baseLimit;
      if (totalPokemons !== null) {
        const remaining = totalPokemons - offSet;
        limit = remaining < baseLimit ? remaining : baseLimit;
      }

      const apiUrl = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offSet}`;
      const res = await fetch(apiUrl);
      const data = await res.json();

      setPokemons(data.results);

      // Solo actualizamos totalPokemons la primera vez
      if (totalPokemons === null) {
        setTotalPokemons(data.count);
      }

      setTimeout(() => {
        setLoading(false);
      }, 500);
    }

    fetchPokemon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offSet]); // Solo depende de offSet

  useEffect(() => {
    setLoading(true);
  }, [offSet]);

  return (
    <div className='Home maxWidth'>
      {loading && <LoadingScreen />}
      {!loading && (
        <>
          <Header resetPagination={() => setOffSet(0)} />
          <Feed pokemons={pokemons} />
          <div className="pagination">
            {offSet > 0 && (
              <button onClick={handlePreviousPage} className='btn'>
                Previous
              </button>
            )}
            {totalPokemons !== null && offSet < totalPokemons - baseLimit && (
              <button onClick={handleNextPage} className='btn'>
                Next
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Home

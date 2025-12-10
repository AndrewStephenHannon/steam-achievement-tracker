import './App.css';
import React, { useEffect, useState } from 'react';
import { getOwnedGames } from './services/steamApi';

function App() {
  const [ownedGames, setOwnedGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchGames() {
      try {
        setIsLoading(true);
        const gamesList = await getOwnedGames();

        if(gamesList) {
          setOwnedGames(gamesList);
        } else {
          setError("Failed to load games data.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchGames();
  }, []);

  if(isLoading) {
    return <div>Loading your Steam library...</div>
  }

  if(error) {
    return <div>Error: {error}</div>
  }

  return (
    <div className="App" style={{ padding: '20px'}}>
      <h1>Owned Games Count: {ownedGames.length}</h1>
      <ul>
        {ownedGames.map((game) => (
          <li key={game.appid}>
            Game ID: {game.appid} | Playtime: {Math.floor(game.playtime_forever / 60)} hours
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

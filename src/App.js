import './App.css';
import React, { useEffect, useState } from 'react';
import { getOwnedGames, getStatsForGame } from './services/steamApi';

function App() {
  const [ownedGames, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchGames() {
      try {
        setIsLoading(true);

        const gamesList = await getOwnedGames();

        if(!gamesList) {
          setError("Failed to load games data.");
          return;
        }

        const gamesWithStats = await Promise.all(
          gamesList.map(async (game) => {
            const stats = await getStatsForGame(game.appid);

            return {
              ...game,
              stats,
            };
          })
        );

        setGames(gamesWithStats);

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
        {ownedGames.map((game) => {
          //console.log(game.stats);

          return (
            <li key={game.appid}>
              Game ID: {game.name} | Achievements: {game.stats?.playerstats?.gameName}
              {game.stats && (
                <div style={{ whiteSpace: "pre-wrap" }}>
                  {JSON.stringify(game.stats, null, 2)}
                </div>
              )}
            </li>
          );
          })}
      </ul>
    </div>
  );
}

export default App;

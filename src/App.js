import './App.css';
import React, { useEffect, useState } from 'react';
import { getGlobalAchievementPercentages, getOwnedGames, getStatsForGame } from './services/steamApi';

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
            const userStats = await getStatsForGame(game.appid);
            const globalStats = await getGlobalAchievementPercentages(game.appid);

            let gameName = userStats?.playerstats?.gameName || "Unknown Game";
            let userAchievements = userStats?.playerstats?.achievements || [];
            let globalAchievements = globalStats?.achievementpercentages?.achievements || [];

            const hasAtLeastOneAchievement = userAchievements.some(ua => ua.achieved === 1);

            if(!hasAtLeastOneAchievement) {
              return {gameName, missingAchievements: [] };
            }

            let missingAchievements = [];

            if(globalAchievements.length > 0) {
              for(let achievement of globalAchievements) {
                let isAchieved = false;

                for(let userAchievement of userAchievements) {
                  if(userAchievement.name.toLowerCase() === achievement.name.toLowerCase()) {
                    isAchieved = true;
                    break;
                  }
                }


                if(!isAchieved) {
                  missingAchievements.push({
                    name: achievement.name,
                    percentage: achievement.percent
                  })
                }
              }
            }

            return {
              appid: game.appid,
              gameName: gameName,
              missingAchievements: missingAchievements
            };
          })
        );

        const validGames = gamesWithStats.filter(game =>
          game.gameName !== "Unknown Game" && game.gameName !== undefined
        );

        const allAchievementsFlat = validGames.flatMap(game => {
          return game.missingAchievements.map(achievement => ({
            gameName: game.gameName,
            name: achievement.name,
            percentage: achievement.percentage
          }));
        });
        const sortedGlobalAchievements = allAchievementsFlat.sort((a, b) =>
          b.percentage - a.percentage
        );

        setGames(sortedGlobalAchievements);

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
    <div className="App" style={{ padding: '20px' }}>
      <h1>Total Missing Achievements: {ownedGames.length}</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {ownedGames.map((item, index) => (
          // index is used as a fallback key since appid isn't on the achievement object
          <li key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
            <span style={{ color: '#666', marginRight: '10px', fontWeight: 'bold' }}>
              {parseFloat(item.percentage).toFixed(1)}%
            </span>
            <strong style={{ color: '#007bff' }}>{item.gameName}</strong>
            <span style={{ margin: '0 10px' }}>—</span>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

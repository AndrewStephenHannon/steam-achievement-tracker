const STEAM_API_KEY = process.env.REACT_APP_STEAM_API_KEY;
const STEAM_ID = process.env.REACT_APP_STEAM_ID;

export async function getOwnedGames() {
    const url = `/IPlayerService/GetOwnedGames/v0001/?key=${STEAM_API_KEY}&steamid=${STEAM_ID}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.response.games;
    } catch (error) {
        console.error("Could not fetch data: ", error);
    }
}

export async function getStatsForGame(appID) {
  //const url = `/api/stats?appid=${appID}`;
  const url = `ISteamUserStats/GetUserStatsForGame/v0002/?appid=${appID}&key=${STEAM_API_KEY}&steamid=${STEAM_ID}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data; // already playerstats from server
  } catch (error) {
    console.error("Could not fetch data: ", error);
  }
}

export async function getGlobalAchievementPercentages(appID) {
  const url = `ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=${appID}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Could not fetch data: ", error);
  }
}
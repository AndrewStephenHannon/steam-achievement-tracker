const STEAM_API_KEY = '1AB33A769D424CB3DFAE0846F2A4A6E3'; // Use environment variables in production!
const STEAM_ID = '76561198032282030'; // e.g., '76561198099490962'
const APP_ID = 3556750;

async function getOwnedGames() {
    const url = `http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=${STEAM_API_KEY}&steamid=${STEAM_ID}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data.response);
    } catch (error) {
        console.error("Could not fetch data:", error);
    }
}

async function getStatsForGame() {
    const url = ` http://api.steampowered.com/ISteamUserStats/GetUserStatsForGame/v0002/?appid=${APP_ID}&key=${STEAM_API_KEY}&steamid=${STEAM_ID}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data.playerstats);
    } catch (error) {
        console.error("Could not fetch data:", error);
    }
}

async function getGlobalStatsForGame() {
    const url = `http://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=${APP_ID}&format=json`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data.achievementpercentages);
    } catch (error) {
        console.error("Could not fetch data:", error);
    }
}

getOwnedGames();
getStatsForGame();
getGlobalStatsForGame();

/* 
-Get owned games
-get achievement states for each game
    -store in hashmap?
-get global stats for each game
    -store in hashmap?
-ignore any achievements from the global list that are already obtained
-rank all achievements across all games by highest to lowest pglobal percentage
-display 10 highest from list with achievement image and info of what game it's from and achievement description
    -look into how to grab achievement icon
    -look into how to have tooltip of game name and achievement description pop upp
-create toggle to remove games that have 0 achievements obtained
-add feature to rank vi game with highest average global achievement percentage per achievement of remaining achievements for player to get (i.e. theoretically easiest game to 100%)
*/
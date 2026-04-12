export default async function handler(req, res) {
  const { appid } = req.query;

  const STEAM_API_KEY = process.env.STEAM_API_KEY;
  const STEAM_ID = process.env.STEAM_ID;

  if (!appid) {
    return res.status(400).json({ error: "Missing appid" });
  }

  const url = `https://api.steampowered.com/ISteamUserStats/GetUserStatsForGame/v0002/?appid=${appid}&key=${STEAM_API_KEY}&steamid=${STEAM_ID}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    res.status(200).json(data.playerstats ?? null);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

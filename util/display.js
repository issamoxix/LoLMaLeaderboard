import champions from "./champ.json";

// Tiers that have no I-IV divisions
const APEX = ["CHALLENGER", "GRANDMASTER", "MASTER"];

export const PAGE_SIZE = 10;

export const profileIcon = (icon) =>
  `https://static.bigbrain.gg/assets/lol/riot_static/13.22.1/img/profileicon/${icon}.png`;

export const tierLabel = ({ tier, rank }) => {
  if (!tier) return "Unranked";
  const name = tier[0] + tier.slice(1).toLowerCase();
  return APEX.includes(tier) || !rank ? name : `${name} ${rank}`;
};

export const tierColor = (tier) =>
  `var(--tier-${(tier || "unranked").toLowerCase()})`;

// null when the player has no recorded ranked games
export const winRate = ({ W, L }) =>
  W + L > 0 ? Math.round((W * 100) / (W + L)) : null;

export const formatNumber = (n) =>
  typeof n === "number" ? n.toLocaleString("en-US") : "–";

export const pageCount = (total) => Math.ceil((total || 0) / PAGE_SIZE);

export const parsePage = (index) => Math.max(1, parseInt(index, 10) || 1);

// "MissFortune" -> "Miss Fortune"
const prettyName = (key) =>
  key === "MonkeyKing" ? "Wukong" : key.replace(/([a-z])([A-Z])/g, "$1 $2");

export const CHAMPIONS = champions
  .map((entry) => {
    const { id, image_url } = Object.values(entry)[0];
    const key = image_url.split("/").pop().replace(".png", "");
    return {
      id,
      key,
      image: `https://ddragon.leagueoflegends.com/cdn/13.22.1/img/champion/${key}.png`,
      name: prettyName(key),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const splashUrl = (key) =>
  `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${key}_0.jpg`;

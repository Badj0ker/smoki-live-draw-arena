export const demoNames = ['MoonRider', 'LuckyFox', 'BFGHunter', 'SpinMaster', 'JackpotJoe', 'NeonTiger', 'WildCardWill', 'CryptoKing77', 'DiamondHands', 'RocketRick', 'LunaBFG', 'Cyberdegen', 'SmokiFan', 'GoldenAce', 'Lilycash', 'Pani', 'LukasLukas', 'Osgledys', 'aHooj', 'LuckyStars', 'RedPhoenix', 'FuryQueen', 'NightOwl', 'SilverWolf'];
export function clampDuration(value: number) { return Math.max(1, Math.min(350, Number.isFinite(value) ? Math.round(value) : 10)); }
export function eligibleNames(names: string[], excluded: string[]) {
  const denied = new Set(excluded.map(name => name.trim().toLowerCase()));
  return [...new Map(names.filter(name => !denied.has(name.toLowerCase())).map(name => [name.toLowerCase(), name])).values()];
}
export function chooseWinners(names: string[], count: number, random: () => number = Math.random) {
  const pool = eligibleNames(names, []);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = pool[i]; const b = pool[j];
    if (a !== undefined && b !== undefined) { pool[i] = b; pool[j] = a; }
  }
  return pool.slice(0, Math.max(1, Math.floor(count)));
}

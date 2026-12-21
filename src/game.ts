export const COLORS = ["red", "green", "yellow", "blue"] as const;
export type Player = typeof COLORS[number];
export type Token = number; // -1 = yard, 0..50 = shared track, 51..56 = home lane, 57 = finished
export interface GameState {
  positions: Record<Player, Token[]>;
  current: number;
  dice: number | null;
  rolled: boolean;
  winner: Player | null;
  message: string;
}
export const SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
const START = [0, 13, 26, 39];
const names = ["Red", "Green", "Yellow", "Blue"];
export const playerName = (p: Player) => names[COLORS.indexOf(p)];
export const freshGame = (): GameState => ({
  positions: { red: [-1,-1,-1,-1], green: [-1,-1,-1,-1], yellow: [-1,-1,-1,-1], blue: [-1,-1,-1,-1] },
  current: 0, dice: null, rolled: false, winner: null, message: "Red's turn — roll the dice."
});
export function globalSquare(player: Player, token: number): number | null {
  if (token < 0 || token > 50) return null;
  return (START[COLORS.indexOf(player)] + token) % 52;
}
export function legalTokens(s: GameState): number[] {
  if (s.dice === null || s.winner || s.rolled) return [];
  const p = COLORS[s.current];
  return s.positions[p].map((pos, i) => {
    if (pos === 57) return -1;
    if (pos === -1) return s.dice === 6 ? i : -1;
    return pos + s.dice <= 57 ? i : -1;
  }).filter(i => i >= 0);
}
export function rollDice(s: GameState, value = Math.floor(Math.random() * 6) + 1): GameState {
  if (s.winner || s.rolled || s.dice !== null) return s;
  const next = { ...s, dice: value, rolled: true };
  const moves = legalTokens({ ...next, rolled: false });
  if (!moves.length) {
    const turn = value === 6 ? s.current : (s.current + 1) % 4;
    return { ...next, current: turn, dice: null, rolled: false, message: value === 6 ? "No legal move. Six gives another turn." : "No legal move. Next player's turn." };
  }
  return { ...next, message: value === 6 ? "Six! Choose a token to move." : "Choose a highlighted token." };
}
export function moveToken(s: GameState, tokenIndex: number): GameState {
  const moves = legalTokens(s);
  if (!moves.includes(tokenIndex) || s.dice === null) return s;
  const p = COLORS[s.current], old = s.positions[p][tokenIndex];
  const destination = old === -1 ? 0 : old + s.dice;
  const positions = { ...s.positions, [p]: [...s.positions[p]] };
  positions[p][tokenIndex] = destination;
  let captured = false;
  const square = globalSquare(p, destination);
  if (square !== null && !SAFE.has(square)) {
    for (const other of COLORS.filter(x => x !== p)) {
      const updated = [...positions[other]];
      updated.forEach((pos, i) => {
        if (globalSquare(other, pos) === square) { updated[i] = -1; captured = true; }
      });
      positions[other] = updated;
    }
  }
  const winner = positions[p].every(x => x === 57) ? p : null;
  const extra = s.dice === 6 || captured;
  const current = winner ? s.current : extra ? s.current : (s.current + 1) % 4;
  return { ...s, positions, current, dice: null, rolled: false, winner,
    message: winner ? playerName(p) + " wins!" : captured ? "Captured! Roll again." : extra ? "Great! Roll again." : playerName(COLORS[current]) + "'s turn." };
}

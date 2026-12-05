/** Exact rules ported from trust-game/backend/app/game_engine.py. */
export type Action = 'C' | 'D';
export type PromiseAction = Action | 'none';
export type Pair = readonly [number, number];
export type Match = { seats: [number, number]; actions: [Action, Action]; points: [number, number] };
export type Turn = { round: number; matches: Match[]; promises: Record<string, PromiseAction> };

export const SEATS = 6;
export const ROUNDS = 10;
export const H_MIN = 1;
export const H_MAX = 6;
export const schedule: ReadonlyArray<ReadonlyArray<Pair>> = [
  [[0, 5], [1, 4], [2, 3]],
  [[0, 4], [5, 3], [1, 2]],
  [[0, 3], [4, 2], [5, 1]],
  [[0, 2], [3, 1], [4, 5]],
  [[0, 1], [2, 5], [3, 4]]
];

export function validateH(h: number): void {
  if (!Number.isInteger(h) || h < H_MIN || h > H_MAX) throw new Error('H must be an integer from 1 to 6');
}

export function payoff(a: Action, b: Action, h: number): [number, number] {
  validateH(h);
  if (!['C', 'D'].includes(a) || !['C', 'D'].includes(b)) throw new Error('Invalid action');
  const x = Number(a === 'D'), y = Number(b === 'D');
  // The numerator is a multiple of 1/9 for integer H; no half-integer ties occur.
  return [Math.round(h * (8 + 2*x - y) ** 2 / 9 - 10*x),
          Math.round(h * (8 + 2*y - x) ** 2 / 9 - 10*y)];
}

export function matrix(h: number): Record<'CC'|'CD'|'DC'|'DD', [number, number]> {
  return { CC: payoff('C', 'C', h), CD: payoff('C', 'D', h),
           DC: payoff('D', 'C', h), DD: payoff('D', 'D', h) };
}

export function pairs(round: number): ReadonlyArray<Pair> {
  if (!Number.isInteger(round) || round < 1 || round > ROUNDS) throw new Error('Invalid round');
  return schedule[(round - 1) % schedule.length];
}

export function opponentOf(seat: number, round: number): number {
  const match = pairs(round).find(p => p.includes(seat));
  if (!match) throw new Error('Invalid seat');
  return match[0] === seat ? match[1] : match[0];
}

export function resolve(round: number, actions: Record<number, Action>, h: number): Match[] {
  validateH(h);
  if (Object.keys(actions).length !== SEATS ||
      Array.from({ length: SEATS }, (_, i) => actions[i]).some(a => a !== 'C' && a !== 'D')) {
    throw new Error('Six valid choices required');
  }
  return pairs(round).map(([a, b]) => ({
    seats: [a, b], actions: [actions[a], actions[b]], points: payoff(actions[a], actions[b], h)
  }));
}

export function totals(history: readonly Turn[]): number[] {
  const scores = Array<number>(SEATS).fill(0);
  for (const turn of history) for (const m of turn.matches) {
    scores[m.seats[0]] += m.points[0];
    scores[m.seats[1]] += m.points[1];
  }
  return scores;
}

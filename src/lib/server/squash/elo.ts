import type { Match, Player } from './store';

export const START_RATING = 1000;
export const K = 32;

export type RatedMatch = Match & {
	/** Ratings at the start of the match's day. */
	winnerBefore: number;
	loserBefore: number;
	/** Ratings once all of that day's matches were applied. */
	winnerAfter: number;
	loserAfter: number;
	delta: number; // points the winner gained (and the loser lost), averaged over orders
};

export type Standing = Player & {
	rating: number;
	wins: number;
	losses: number;
};

/** Chronological order: by match date, then by when it was logged. */
export function sortMatches(matches: Match[]) {
	return [...matches].sort((a, b) =>
		a.date === b.date ? a.createdAt - b.createdAt : a.date < b.date ? -1 : 1
	);
}

/**
 * Replays history one day at a time. The order matches are logged in within a
 * day is arbitrary, so a day isn't replayed in that order: scoreDay plays the
 * day's matches through ordinary Elo in many random orders and averages them.
 * Days themselves are applied in date order, so a back-dated match slots into
 * the right place and later days are recomputed.
 */
export function computeLadder(players: Player[], matches: Match[]) {
	const ratings = new Map(players.map((p) => [p.id, START_RATING]));
	const record = new Map(players.map((p) => [p.id, { wins: 0, losses: 0 }]));
	const rated: RatedMatch[] = [];

	const days = new Map<string, Match[]>();
	for (const m of sortMatches(matches)) {
		if (!ratings.has(m.winnerId) || !ratings.has(m.loserId)) continue;
		days.set(m.date, [...(days.get(m.date) ?? []), m]);
	}

	for (const dayMatches of days.values()) {
		const start = new Map(ratings);
		const deltas = scoreDay(start, dayMatches);
		const scored = dayMatches.map((m, i) => ({
			m,
			w: start.get(m.winnerId)!,
			l: start.get(m.loserId)!,
			delta: deltas[i]
		}));
		for (const { m, delta } of scored) {
			ratings.set(m.winnerId, ratings.get(m.winnerId)! + delta);
			ratings.set(m.loserId, ratings.get(m.loserId)! - delta);
			record.get(m.winnerId)!.wins++;
			record.get(m.loserId)!.losses++;
		}
		for (const { m, w, l, delta } of scored) {
			rated.push({
				...m,
				winnerBefore: w,
				loserBefore: l,
				winnerAfter: ratings.get(m.winnerId)!,
				loserAfter: ratings.get(m.loserId)!,
				delta
			});
		}
	}

	const standings: Standing[] = players
		.map((p) => ({ ...p, rating: ratings.get(p.id)!, ...record.get(p.id)! }))
		.sort((a, b) => b.rating - a.rating || b.wins - a.wins || a.name.localeCompare(b.name));

	return { standings, matches: rated.reverse() }; // newest first
}

/**
 * Random orders tried per day. On the ladder's history, 2,000 to 200,000 all
 * land on the same whole-point ratings; 5,000 leaves some margin.
 */
const ORDERINGS = 5_000;

const LN10_400 = Math.LN10 / 400;

/** Small seeded generator, so a day always comes out the same. */
function mulberry32(seed: number) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function hash(text: string) {
	let h = 2166136261;
	for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
	return h >>> 0;
}

/**
 * Points the winner of each of a day's matches gains (and the loser loses).
 * Every possible order is too many to try (a 29-match day has about 10^30),
 * so the matches are run through Elo one at a time in ORDERINGS random orders
 * and each match's change is averaged. The averages are then rounded per pair
 * of players, so the whole points shown against an opponent add up to the
 * rounded total between the two.
 */
function scoreDay(start: Map<string, number>, day: Match[]): number[] {
	// A day's result depends only on its matches and everyone's starting
	// ratings, so a warm server reuses it until either changes.
	const key = day
		.map(
			(m) => `${m.id}:${m.winnerId}>${m.loserId}@${start.get(m.winnerId)}/${start.get(m.loserId)}`
		)
		.join(',');
	const cached = dayCache.get(day[0].date);
	if (cached?.key === key) return cached.deltas;
	const deltas = averageOrders(start, day);
	dayCache.set(day[0].date, { key, deltas });
	return deltas;
}

const dayCache = new Map<string, { key: string; deltas: number[] }>();

function averageOrders(start: Map<string, number>, day: Match[]): number[] {
	const ids = [...new Set(day.flatMap((m) => [m.winnerId, m.loserId]))];
	const index = new Map(ids.map((id, i) => [id, i]));
	const r0 = Float64Array.from(ids, (id) => start.get(id)!);
	const w = Int32Array.from(day, (m) => index.get(m.winnerId)!);
	const l = Int32Array.from(day, (m) => index.get(m.loserId)!);
	const n = day.length;
	const order = Int32Array.from(day, (_, i) => i);
	const r = new Float64Array(ids.length);
	const sum = new Float64Array(n);
	const random = mulberry32(hash(day[0].date));

	for (let t = 0; t < ORDERINGS; t++) {
		r.set(r0);
		for (let i = n - 1; i > 0; i--) {
			const j = Math.floor(random() * (i + 1));
			const o = order[i];
			order[i] = order[j];
			order[j] = o;
		}
		for (let k = 0; k < n; k++) {
			const m = order[k];
			const a = w[m];
			const b = l[m];
			const d = K / (1 + Math.exp((r[a] - r[b]) * LN10_400));
			r[a] += d;
			r[b] -= d;
			sum[m] += d;
		}
	}

	// Round per pair: signed from the first-named player's side, floor every
	// match, then add a point to the largest remainders until the pair's total
	// matches its rounded sum.
	const pairs = new Map<string, number[]>();
	day.forEach((m, i) => {
		const key = [m.winnerId, m.loserId].sort().join(' ');
		pairs.set(key, [...(pairs.get(key) ?? []), i]);
	});
	const deltas = new Array<number>(n);
	for (const [key, list] of pairs) {
		const side = key.split(' ')[0];
		const signed = list.map((i) => (day[i].winnerId === side ? 1 : -1) * (sum[i] / ORDERINGS));
		const rounded = signed.map(Math.floor);
		let need = Math.round(signed.reduce((a, b) => a + b, 0)) - rounded.reduce((a, b) => a + b, 0);
		const byRemainder = signed
			.map((v, j) => j)
			.sort((a, b) => signed[b] - rounded[b] - (signed[a] - rounded[a]));
		for (const j of byRemainder) if (need-- > 0) rounded[j]++;
		list.forEach((i, j) => (deltas[i] = (day[i].winnerId === side ? 1 : -1) * rounded[j]));
	}
	return deltas;
}

export type DayOpponent = {
	id: string;
	won: boolean;
	score: string | null;
	delta: number; // signed, for this player
};

/** One point per day a player played: their end-of-day rating and what happened that day. */
export type DayPoint = {
	date: string; // YYYY-MM-DD
	rating: number;
	wins: number;
	losses: number;
	net: number;
	opponents: DayOpponent[];
};

/**
 * A player's rating history, one point per day played, oldest first. `matches`
 * is computeLadder's output; all of a day's matches are applied together, so
 * every match that day carries the same end-of-day rating.
 */
export function dailyHistory(playerId: string, matches: RatedMatch[]): DayPoint[] {
	const days: DayPoint[] = [];
	for (const m of [...matches].reverse()) {
		const won = m.winnerId === playerId;
		if (!won && m.loserId !== playerId) continue;
		let day = days.at(-1);
		if (day?.date !== m.date) {
			day = { date: m.date, rating: 0, wins: 0, losses: 0, net: 0, opponents: [] };
			days.push(day);
		}
		day.rating = won ? m.winnerAfter : m.loserAfter;
		day.net = day.rating - (won ? m.winnerBefore : m.loserBefore);
		if (won) day.wins++;
		else day.losses++;
		day.opponents.push({
			id: won ? m.loserId : m.winnerId,
			won,
			score: m.score,
			delta: won ? m.delta : -m.delta
		});
	}
	return days;
}

import { MatchType, MatchResult } from '../types.js';

/**
 * Generates a series of randomized matches between two teams.
 */
export function generateMatches(
  numMatches: number,
  matchType: MatchType
): MatchResult[] {
  const results: MatchResult[] = [];
  
  for (let i = 0; i < numMatches; i++) {
    results.push({
      matchType,
      teamA: {
        runs: generateScore(),
        overs: generateOvers(matchType),
        wickets: generateWickets(),
      },
      teamB: {
        runs: generateScore(),
        overs: generateOvers(matchType),
        wickets: generateWickets(),
      },
    });
  }

  return results;
}

function generateScore(): number {
  return generateRandom(50, 250);
}

function generateWickets(): number {
  return generateRandom(0, 10);
}

function generateRandom(min: number, max: number, floor = true): number {
  const rand = Math.random() * (max - min + 1) + min;
  return floor ? Math.floor(rand) : rand;
}

function generateOvers(matchType: MatchType): number {
  switch (matchType) {
    case MatchType.ODI:
      return generateRandom(30, 50, false);
    case MatchType.T20:
      return generateRandom(10, 20, false);
    default:
      throw new Error('Unsupported match type.');
  }
}

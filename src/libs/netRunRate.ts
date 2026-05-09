import { MatchType, MatchResult, RunRate } from '../types.js';

/**
 * Calculates the Net Run Rate for a series of matches.
 */
export function calculateNetRunRate(matches: MatchResult[]): RunRate {
  const teamAScores = matches.reduce((acc, result) => acc + result.teamA.runs, 0);
  const teamAOvers = matches.reduce((acc, result) => {
    if (result.teamA.wickets === 10) {
      return acc + (result.matchType === MatchType.T20 ? 20 : 50);
    }
    return acc + result.teamA.overs;
  }, 0);

  const teamBScores = matches.reduce((acc, result) => acc + result.teamB.runs, 0);
  const teamBOvers = matches.reduce((acc, result) => {
    if (result.teamB.wickets === 10) {
      return acc + (result.matchType === MatchType.T20 ? 20 : 50);
    }
    return acc + result.teamB.overs;
  }, 0);

  return {
    teamA: (teamAScores / teamAOvers) - (teamBScores / teamBOvers),
    teamB: (teamBScores / teamBOvers) - (teamAScores / teamAOvers),
  };
}

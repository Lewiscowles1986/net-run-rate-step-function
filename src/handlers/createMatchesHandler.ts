import { Handler } from 'aws-lambda';
import { MatchType, MatchResult } from '../types.js';
import { generateMatches } from '../libs/matches.js';

export interface MatchEvent {
  teamA: string;
  teamB: string;
  matchType: MatchType;
  numMatches: number;
}

/**
 * AWS Lambda handler to generate randomized matches between two teams.
 */
export const handler: Handler<MatchEvent, MatchResult[]> = async (event) => {
  const { teamA, teamB, matchType, numMatches } = event;
  
  console.log(`A series of ${numMatches} ${matchType} matches is created between ${teamA} & ${teamB}.`);

  return generateMatches(numMatches, matchType);
};

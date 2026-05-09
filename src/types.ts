export enum MatchType {
  T20 = 't20',
  ODI = 'ODI',
}

export interface MatchScore {
  runs: number;
  overs: number;
  wickets: number;
}

export interface MatchResult {
  matchType: MatchType;
  teamA: MatchScore;
  teamB: MatchScore;
}

export interface RunRate {
  teamA: number;
  teamB: number;
}

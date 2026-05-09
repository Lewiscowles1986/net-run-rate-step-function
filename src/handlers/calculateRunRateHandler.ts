import { Handler } from 'aws-lambda';
import { MatchResult, RunRate } from '../types.js';
import { calculateNetRunRate } from '../libs/netRunRate.js';

/**
 * AWS Lambda handler to calculate the Net Run Rate for a series of matches.
 */
export const handler: Handler<MatchResult[], RunRate> = async (event) => {
  return calculateNetRunRate(event);
};

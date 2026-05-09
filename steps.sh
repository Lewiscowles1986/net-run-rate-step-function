#!/bin/bash
set -e

# Build
npm run build

# Zip
cd dist
zip -r ./createMatches.zip ./createMatchesHandler.mjs ./createMatchesHandler.mjs.map
zip -r ./calculateRunRate.zip ./calculateRunRateHandler.mjs ./calculateRunRateHandler.mjs.map
cd ..

# AWS Setup
export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1
ENDPOINT=http://localhost:4566
SF_ENDPOINT=http://localhost:8083

# Cleanup old functions/state machine
aws lambda delete-function --endpoint-url $ENDPOINT --function-name CreateMatchesFunction || true
aws lambda delete-function --endpoint-url $ENDPOINT --function-name CalculateRunRateFunction || true
aws stepfunctions --endpoint-url $SF_ENDPOINT delete-state-machine --state-machine-arn arn:aws:states:us-east-1:123456789012:stateMachine:NetRunRateCalculatorStateMachine || true

# Create functions
aws lambda create-function \
    --endpoint-url $ENDPOINT \
    --function-name CreateMatchesFunction \
    --runtime nodejs20.x \
    --handler createMatchesHandler.handler \
    --role arn:aws:iam::000000000000:role/DummyRole \
    --zip-file fileb://dist/createMatches.zip

aws lambda create-function \
    --endpoint-url $ENDPOINT \
    --function-name CalculateRunRateFunction \
    --runtime nodejs20.x \
    --handler calculateRunRateHandler.handler \
    --role arn:aws:iam::000000000000:role/DummyRole \
    --zip-file fileb://dist/calculateRunRate.zip

echo "Waiting for functions to be active..."
aws lambda wait function-active-v2 --endpoint-url $ENDPOINT --function-name CreateMatchesFunction
aws lambda wait function-active-v2 --endpoint-url $ENDPOINT --function-name CalculateRunRateFunction

# Create state machine
aws stepfunctions --endpoint-url $SF_ENDPOINT create-state-machine \
    --definition file://state-machine.json \
    --name "NetRunRateCalculatorStateMachine" \
    --role-arn "arn:aws:iam::000000000000:role/DummyRole"

# Start execution
aws stepfunctions --endpoint-url $SF_ENDPOINT start-execution \
    --state-machine arn:aws:states:us-east-1:123456789012:stateMachine:NetRunRateCalculatorStateMachine \
    --name test-execution-$(date +%s) \
    --input "{\"teamA\":\"India\", \"teamB\": \"Australia\", \"numMatches\": 3, \"matchType\": \"t20\"}"

#!/bin/bash

# Start the cron tasks server with Bun
echo "Starting Cron Tasks Server with Bun..."

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
    echo "Environment variables loaded from .env"
else
    echo "Warning: .env file not found"
fi

# Start the server
bun run index.ts

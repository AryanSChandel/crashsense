#!/bin/bash
set -e
echo "⏳ Waiting for Ollama to be ready..."
until curl -s http://localhost:11434/api/tags > /dev/null 2>&1; do
  sleep 2
done
echo "✅ Ollama is ready"

MODEL="${OLLAMA_MODEL:-mistral}"
echo "📦 Pulling $MODEL (first run may take several minutes)..."
curl -s http://localhost:11434/api/pull -d "{\"name\": \"$MODEL\"}" | \
  grep -o '"status":"[^"]*"' | tail -n 20

echo "✅ Model ready. Start the app with: npm run dev"

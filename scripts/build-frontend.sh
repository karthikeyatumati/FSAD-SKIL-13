#!/bin/bash
# =====================================================
# SKILL-13: Task 1 - Generate React Production Build
# =====================================================

echo "=========================================="
echo "  Building React Frontend..."
echo "=========================================="

cd ../frontend

# Set production env variables
export REACT_APP_API_BASE_URL=http://localhost:8080
export REACT_APP_VERSION=1.0.0

npm install
npm run build

echo ""
echo "✅ React build generated at: frontend/build/"
echo "=========================================="

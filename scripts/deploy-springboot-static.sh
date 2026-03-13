#!/bin/bash
# =====================================================
# SKILL-13: Alternative - Serve React via Spring Boot
# (Copy React build into Spring Boot /static folder)
# =====================================================

echo "=========================================="
echo "  Copying React build into Spring Boot..."
echo "=========================================="

# Step 1: Build React
cd ../frontend && npm run build

# Step 2: Copy to Spring Boot static resources
cp -r build/* ../backend/src/main/resources/static/

# Step 3: Rebuild Spring Boot JAR
cd ../backend && mvn clean package -DskipTests

echo ""
echo "✅ Single JAR deployment ready!"
echo "   Run: java -jar target/FSAD-Skill13-Deployment.jar"
echo "   Open: http://localhost:8080"
echo "=========================================="

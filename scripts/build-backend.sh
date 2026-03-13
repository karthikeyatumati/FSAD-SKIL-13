#!/bin/bash
# =====================================================
# SKILL-13: Task 2 - Package Spring Boot as JAR
# =====================================================

echo "=========================================="
echo "  Packaging Spring Boot as JAR..."
echo "=========================================="

cd ../backend

mvn clean package -DskipTests

echo ""
echo "✅ JAR created at: backend/target/FSAD-Skill13-Deployment.jar"
echo "=========================================="

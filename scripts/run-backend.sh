#!/bin/bash
# =====================================================
# SKILL-13: Task 4 - Run Backend JAR
# =====================================================

echo "=========================================="
echo "  Starting Spring Boot Backend..."
echo "=========================================="

# Task 3 & 4: Run JAR with environment variables
java \
  -DSERVER_PORT=8080 \
  -DDB_USERNAME=sa \
  -DDB_PASSWORD= \
  -jar ../backend/target/FSAD-Skill13-Deployment.jar

# Alternative with explicit env:
# SERVER_PORT=8080 java -jar ../backend/target/FSAD-Skill13-Deployment.jar

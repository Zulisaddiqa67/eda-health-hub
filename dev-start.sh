#!/bin/bash

echo "🚀 Starting EDAH-PHARMA Development Environment..."

# Start Backend in watch mode
# This uses the embedded Tomcat and watches for Java changes via DevTools
echo "☕ Starting Spring Boot Backend (Development Mode)..."
cd /app/backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev &

# Start Frontend with Vite Hot Module Replacement (HMR)
# We use --host to ensure it's accessible outside the container
echo "⚛️ Starting React Frontend (Vite Dev Mode)..."
cd /app/frontend
npm install
npm run dev -- --host 0.0.0.0 --port 3000 &

# Keep the script running
wait

#!/bin/bash

echo "Starting Tomcat 11..."
/opt/tomcat/bin/startup.sh

echo "Starting Node.js Frontend..."
cd /app/frontend
serve -s dist -l 3000

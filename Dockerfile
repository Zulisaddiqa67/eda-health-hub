# Base Image: Eclipse Temurin provides stable OpenJDK builds
# We use jammy (Ubuntu 22.04) as the base OS.
FROM eclipse-temurin:25-jdk-jammy

# 1. Install Dependencies & Node.js 24 LTS
RUN apt-get update && apt-get install -y \
    curl wget unzip git software-properties-common && \
    curl -fsSL https://deb.nodesource.com/setup_24.x | bash - && \
    apt-get install -y nodejs && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# 2. Install Tomcat 11.0.21
# Download and extract Tomcat to /opt/tomcat
RUN wget https://archive.apache.org/dist/tomcat/tomcat-11/v11.0.21/bin/apache-tomcat-11.0.21.tar.gz -O /tmp/tomcat.tar.gz && \
    tar xzf /tmp/tomcat.tar.gz -C /opt/ && \
    mv /opt/apache-tomcat-11.0.21 /opt/tomcat && \
    rm /tmp/tomcat.tar.gz

# Set working directory
WORKDIR /app

# 3. Build Backend (Spring Boot WAR)
COPY backend /app/backend
WORKDIR /app/backend
RUN ./mvnw clean package -DskipTests
# Remove default Tomcat webapps and deploy ROOT.war
RUN rm -rf /opt/tomcat/webapps/* && \
    cp target/api-0.0.1-SNAPSHOT.war /opt/tomcat/webapps/ROOT.war

# 4. Build Frontend (React / Vite)
COPY frontend /app/frontend
WORKDIR /app/frontend
RUN npm install

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build
# Install a simple HTTP server to serve the React static files
RUN npm install -g serve

# 5. Setup Entrypoint script
COPY start.sh /app/start.sh
RUN sed -i 's/\r$//' /app/start.sh
RUN chmod +x /app/start.sh

# Expose backend (8080) and frontend (3000) ports
EXPOSE 8080 3000

# Start both services
WORKDIR /app
CMD ["/app/start.sh"]

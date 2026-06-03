# --- STAGE 1: Backend Build (Cache Dependencies) ---
FROM eclipse-temurin:latest AS backend-builder
WORKDIR /app/backend
# Copy only Maven files first to cache dependencies
COPY backend/pom.xml backend/mvnw ./
COPY backend/.mvn .mvn
# Fix Windows line endings and permissions before running
RUN sed -i 's/\r$//' ./mvnw && chmod +x ./mvnw
# Download dependencies - this layer is cached unless pom.xml changes
RUN ./mvnw dependency:go-offline -B
# Now copy source and build
COPY backend/src src
RUN ./mvnw package -DskipTests

# --- STAGE 2: Frontend Build (Cache Dependencies) ---
FROM node:latest AS frontend-builder
WORKDIR /app/frontend
# Copy package files first
COPY frontend/package*.json ./
RUN npm install
# Copy source and build with ARG
COPY frontend .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# --- STAGE 3: Final Production Image ---
FROM eclipse-temurin:latest
# Install Node.js (needed for 'serve') and other utilities
RUN apt-get update && apt-get install -y \
    curl wget unzip software-properties-common && \
    curl -fsSL https://deb.nodesource.com/setup_24.x | bash - && \
    apt-get install -y nodejs && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Install Tomcat 11.0.21
RUN wget https://archive.apache.org/dist/tomcat/tomcat-11/v11.0.21/bin/apache-tomcat-11.0.21.tar.gz -O /tmp/tomcat.tar.gz && \
    tar xzf /tmp/tomcat.tar.gz -C /opt/ && \
    mv /opt/apache-tomcat-11.0.21 /opt/tomcat && \
    rm /tmp/tomcat.tar.gz

# Install 'serve' globally
RUN npm install -g serve

WORKDIR /app

# # Runtime defaults (can be overridden from compose/.env)
# ENV ADMIN_EMAIL=admin@edahpharma.com \
#     ADMIN_PASSWORD=admin123 \
#     JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970 \
#     JWT_EXPIRATION=86400000 \
#     DB_USERNAME=edah_user \
#     DB_PASSWORD=edah_pass_123 \
#     UPLOAD_DIR=/opt/uploads

# Create dedicated upload directory used by Spring property file.upload-dir=${UPLOAD_DIR:uploads}
RUN mkdir -p /opt/uploads/public /opt/uploads/private && chmod -R 775 /opt/uploads

# Keep uploads in a dedicated mount point
VOLUME ["/opt/uploads"]

# Copy built artifacts from previous stages
# Deploy backend to Tomcat
RUN rm -rf /opt/tomcat/webapps/*
COPY --from=backend-builder /app/backend/target/*.war /opt/tomcat/webapps/ROOT.war

# Copy frontend static files
COPY --from=frontend-builder /app/frontend/dist /app/frontend/dist

# Setup Entrypoint script
COPY start.sh /app/start.sh
RUN sed -i 's/\r$//' /app/start.sh
RUN chmod +x /app/start.sh

# Expose backend (8080) and frontend (3000) ports
EXPOSE 8080 3000

CMD ["/app/start.sh"]

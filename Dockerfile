# Build stage
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for building)
RUN npm ci

# Copy source code
COPY . .

# Build the frontend
RUN npm run build

# Build the server
RUN npm run build:server

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy built frontend
COPY --from=build /app/dist ./dist

# Copy built server
COPY --from=build /app/dist-server ./dist-server

# Expose the port that Cloud Run will use
EXPOSE 8080

# Start the server
CMD ["npm", "start"]
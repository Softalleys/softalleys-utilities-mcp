# Use Node.js LTS version
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./

# Copy source code (needed before npm ci because of prepare script)
COPY src ./src

# Install dependencies (this will also run the build via prepare script)
RUN npm ci

# Set the entrypoint
ENTRYPOINT ["node", "build/index.js"]

# Expose stdio for MCP communication
CMD []

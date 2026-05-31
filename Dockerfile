# Use official Node.js runtime
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose port your app runs on
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
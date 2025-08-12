# Use a minimal base image with Node.js and Alpine Linux
FROM node:18-alpine AS build

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy only package.json and package-lock.json to install dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Build the Next.js application
RUN npm run build

# Expose the port on which your app runs
EXPOSE 3000

# Start the Next.js application
CMD ["npm", "start"]
